import { useEffect, useState } from 'react';
import type {
  EmergencyCategory,
  Language,
  ScamAnalysisResult,
  TrustedContact,
} from './types';
import {
  UI_COPY,
  buildWhatsappMessage,
  getPresetIntervention,
} from './data/guidance';
import { TopBar } from './components/TopBar';
import { HomeScreen } from './components/HomeScreen';
import { InterventionScreen } from './components/InterventionScreen';
import { FamilyContactModal } from './components/FamilyContactModal';
import { WhatsappConfirmModal } from './components/WhatsappConfirmModal';

const STORAGE_CONTACT_KEY = 'pause_protect_family_contact';
const STORAGE_LANG_KEY = 'pause_protect_language';
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_FILE_BYTES = 4 * 1024 * 1024;

function loadStoredContact(): TrustedContact | null {
  try {
    const raw = localStorage.getItem(STORAGE_CONTACT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<TrustedContact>;
    if (typeof parsed.phone === 'string' && /^\d{10}$/.test(parsed.phone)) {
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        phone: parsed.phone,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function loadStoredLanguage(): Language {
  try {
    const raw = localStorage.getItem(STORAGE_LANG_KEY);
    if (raw === 'hi' || raw === 'kn' || raw === 'en') {
      return raw;
    }
    return 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(loadStoredLanguage);
  const [trustedContact, setTrustedContact] = useState<TrustedContact | null>(loadStoredContact);

  const [view, setView] = useState<'home' | 'intervention'>('home');
  const [activePresetCategory, setActivePresetCategory] = useState<EmergencyCategory | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ScamAnalysisResult | null>(null);

  const [messageText, setMessageText] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [userConsented, setUserConsented] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false);
  const [pendingWhatsappAfterSave, setPendingWhatsappAfterSave] = useState(false);

  const strings = UI_COPY[language];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
    document.documentElement.lang = language;
  }, [language]);

  const handleSaveContact = (contact: TrustedContact) => {
    setTrustedContact(contact);
    try {
      localStorage.setItem(STORAGE_CONTACT_KEY, JSON.stringify(contact));
    } catch {
      // Ignore storage quota errors
    }
    if (pendingWhatsappAfterSave) {
      setPendingWhatsappAfterSave(false);
      setIsWhatsappModalOpen(true);
    }
  };

  const handleRemoveContact = () => {
    setTrustedContact(null);
    setPendingWhatsappAfterSave(false);
    try {
      localStorage.removeItem(STORAGE_CONTACT_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleImageSelect = (file: File) => {
    setErrorMessage(null);
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setErrorMessage(strings.errorInvalidFile);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMessage(strings.errorFileTooLarge);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = dataUrl.indexOf(',');
      if (commaIdx === -1) {
        setErrorMessage(strings.errorInvalidFile);
        return;
      }
      setImageBase64(dataUrl.slice(commaIdx + 1));
      setImageMimeType(file.type);
      setImagePreviewUrl(dataUrl);
      setImageName(file.name);
    };
    reader.onerror = () => {
      setErrorMessage(strings.errorInvalidFile);
    };
    reader.readAsDataURL(file);
  };

  const handleImageRemove = () => {
    setImageBase64(null);
    setImageMimeType(null);
    setImagePreviewUrl(null);
    setImageName(null);
  };

  const handleTriggerEmergency = (category: EmergencyCategory) => {
    setErrorMessage(null);
    setActivePresetCategory(category);
    setAnalysisResult(null);
    setView('intervention');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalyzeSubmit = async () => {
    setErrorMessage(null);
    const trimmed = messageText.trim();

    if (!trimmed && !imageBase64) {
      setErrorMessage(strings.errorEmptyInput);
      return;
    }
    if (!userConsented) {
      setErrorMessage(strings.errorConsentRequired);
      return;
    }

    setIsAnalyzing(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messageText: trimmed || undefined,
          imageBase64: imageBase64 || undefined,
          imageMimeType: imageMimeType || undefined,
          language,
          userConsented: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg =
          typeof data?.error === 'string' && data.error
            ? data.error
            : `${strings.errorPrefix} HTTP ${res.status}`;
        setErrorMessage(msg);
        return;
      }

      setActivePresetCategory(null);
      setAnalysisResult(data as ScamAnalysisResult);
      setView('intervention');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMessage(
        `${strings.errorPrefix} ${strings.helplineBanner}`,
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = (text: string) => {
    setErrorMessage(null);
    setMessageText(text);
  };

  const handleGoHomeClear = () => {
    setView('home');
    setActivePresetCategory(null);
    setAnalysisResult(null);
    setMessageText('');
    handleImageRemove();
    setUserConsented(false);
    setErrorMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddMoreContext = () => {
    setView('home');
    setErrorMessage(null);
    window.scrollTo({ top: 280, behavior: 'smooth' });
  };

  const currentResult: ScamAnalysisResult | null =
    view === 'intervention'
      ? activePresetCategory
        ? getPresetIntervention(activePresetCategory, language)
        : analysisResult
      : null;

  const handleAlertFamily = () => {
    if (!trustedContact) {
      setPendingWhatsappAfterSave(true);
      setIsFamilyModalOpen(true);
      return;
    }
    setIsWhatsappModalOpen(true);
  };

  const whatsappPreview = currentResult
    ? buildWhatsappMessage(language, currentResult, trustedContact?.name)
    : '';

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413]">
      <TopBar
        language={language}
        onLanguageChange={setLanguage}
        trustedContact={trustedContact}
        onOpenFamilyModal={() => {
          setPendingWhatsappAfterSave(false);
          setIsFamilyModalOpen(true);
        }}
        onGoHome={handleGoHomeClear}
        strings={strings}
      />

      {view === 'home' || !currentResult ? (
        <HomeScreen
          language={language}
          strings={strings}
          messageText={messageText}
          onMessageTextChange={(val) => {
            setMessageText(val);
            if (errorMessage) setErrorMessage(null);
          }}
          imagePreviewUrl={imagePreviewUrl}
          imageName={imageName}
          onImageSelect={handleImageSelect}
          onImageRemove={handleImageRemove}
          userConsented={userConsented}
          onConsentChange={(val) => {
            setUserConsented(val);
            if (errorMessage) setErrorMessage(null);
          }}
          isAnalyzing={isAnalyzing}
          errorMessage={errorMessage}
          onTriggerEmergency={handleTriggerEmergency}
          onAnalyzeSubmit={handleAnalyzeSubmit}
          onLoadSample={(text) => handleLoadSample(text)}
        />
      ) : (
        <InterventionScreen
          language={language}
          result={currentResult}
          isPresetMode={Boolean(activePresetCategory)}
          trustedContact={trustedContact}
          strings={strings}
          onBackHome={handleGoHomeClear}
          onAddMoreContext={handleAddMoreContext}
          onAlertFamily={handleAlertFamily}
        />
      )}

      <FamilyContactModal
        isOpen={isFamilyModalOpen}
        initialContact={trustedContact}
        onSave={handleSaveContact}
        onRemove={handleRemoveContact}
        onClose={() => {
          setPendingWhatsappAfterSave(false);
          setIsFamilyModalOpen(false);
        }}
        strings={strings}
      />

      <WhatsappConfirmModal
        isOpen={isWhatsappModalOpen}
        contact={trustedContact}
        message={whatsappPreview}
        onClose={() => setIsWhatsappModalOpen(false)}
        strings={strings}
      />
    </div>
  );
}
