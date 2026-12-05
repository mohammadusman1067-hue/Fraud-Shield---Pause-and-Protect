import { useRef } from 'react';
import {
  AlertCircle,
  ImagePlus,
  Landmark,
  Link2,
  Loader2,
  Lock,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import type { EmergencyCategory, Language } from '../types';
import { SAMPLE_SCENARIOS, type UIStrings } from '../data/guidance';

interface HomeScreenProps {
  language: Language;
  strings: UIStrings;
  messageText: string;
  onMessageTextChange: (text: string) => void;
  imagePreviewUrl: string | null;
  imageName: string | null;
  onImageSelect: (file: File) => void;
  onImageRemove: () => void;
  userConsented: boolean;
  onConsentChange: (consented: boolean) => void;
  isAnalyzing: boolean;
  errorMessage: string | null;
  onTriggerEmergency: (category: EmergencyCategory) => void;
  onAnalyzeSubmit: () => void;
  onLoadSample: (text: string, category: EmergencyCategory) => void;
}

export function HomeScreen({
  language,
  strings,
  messageText,
  onMessageTextChange,
  imagePreviewUrl,
  imageName,
  onImageSelect,
  onImageRemove,
  userConsented,
  onConsentChange,
  isAnalyzing,
  errorMessage,
  onTriggerEmergency,
  onAnalyzeSubmit,
  onLoadSample,
}: HomeScreenProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
    e.target.value = '';
  };

  return (
    <main className="mx-auto max-w-5xl px-4 pb-14 pt-6 sm:px-6 sm:pt-8">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
          {strings.calmHeadline}
        </h1>
        <p className="mt-2.5 text-lg text-[#4A4741]">{strings.calmSubhead}</p>
      </section>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <section
          aria-labelledby="emergency-triggers-heading"
          className="space-y-3.5 lg:col-span-5"
        >
          <div>
            <h2
              id="emergency-triggers-heading"
              className="text-xl font-bold text-[#141413]"
            >
              {strings.triggersSectionTitle}
            </h2>
            <p className="mt-1 text-base text-[#4A4741]">{strings.triggersSectionHint}</p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => onTriggerEmergency('digital_arrest')}
              className="flex min-h-[82px] w-full items-start gap-4 rounded-2xl border border-[#F5C2C2] bg-[#FEF2F2] p-4 text-left transition-transform active:scale-[0.99] hover:border-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <ShieldAlert
                className="mt-0.5 h-7 w-7 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
              <div>
                <div className="text-lg font-bold text-[#7F1D1D]">
                  {strings.triggerDigitalTitle}
                </div>
                <div className="mt-1 text-base text-[#4A4741]">
                  {strings.triggerDigitalDesc}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onTriggerEmergency('bank_kyc')}
              className="flex min-h-[82px] w-full items-start gap-4 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-left transition-transform active:scale-[0.99] hover:border-[#B45309] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
            >
              <Landmark
                className="mt-0.5 h-7 w-7 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <div>
                <div className="text-lg font-bold text-[#78350F]">
                  {strings.triggerBankTitle}
                </div>
                <div className="mt-1 text-base text-[#4A4741]">
                  {strings.triggerBankDesc}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onTriggerEmergency('suspicious_link')}
              className="flex min-h-[82px] w-full items-start gap-4 rounded-2xl border border-[var(--border-hairline)] bg-white p-4 text-left transition-transform active:scale-[0.99] hover:border-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <Link2
                className="mt-0.5 h-7 w-7 shrink-0 text-[#141413]"
                aria-hidden="true"
              />
              <div>
                <div className="text-lg font-bold text-[#141413]">
                  {strings.triggerLinkTitle}
                </div>
                <div className="mt-1 text-base text-[#4A4741]">
                  {strings.triggerLinkDesc}
                </div>
              </div>
            </button>
          </div>
        </section>

        <section
          aria-labelledby="checker-heading"
          className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-6 lg:col-span-7"
        >
          <h2 id="checker-heading" className="text-xl font-bold text-[#141413]">
            {strings.checkerTitle}
          </h2>
          <p className="mt-1 flex items-start gap-2 text-sm font-semibold text-[#0F766E]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{strings.checkerSubtitle}</span>
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="scam-message-input"
                className="block text-base font-semibold text-[#141413]"
              >
                {strings.pasteLabel}
              </label>
              <textarea
                id="scam-message-input"
                rows={4}
                value={messageText}
                onChange={(e) => onMessageTextChange(e.target.value)}
                placeholder={strings.pastePlaceholder}
                disabled={isAnalyzing}
                className="mt-1.5 w-full rounded-xl border border-[#CFC8BC] bg-[#FAF8F5] p-3.5 text-base text-[#141413] placeholder:text-[#78736A] focus:border-[#0F766E] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                id="screenshot-upload-input"
                disabled={isAnalyzing}
              />

              {!imagePreviewUrl ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isAnalyzing}
                  className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl border border-dashed border-[#A8A196] bg-[#FAF8F5] px-4 py-3 text-base font-semibold text-[#141413] transition-colors hover:bg-[#F3EFE8] disabled:opacity-60"
                >
                  <ImagePlus className="h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <span>{strings.uploadLabel}</span>
                  <span className="text-sm font-normal text-[#4A4741]">
                    · {strings.uploadHint}
                  </span>
                </button>
              ) : (
                <div className="flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={imagePreviewUrl}
                      alt="Uploaded screenshot preview"
                      className="h-16 w-16 shrink-0 rounded-lg border border-[var(--border-hairline)] object-cover"
                    />
                    <span className="truncate text-sm font-medium text-[#141413]">
                      {imageName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onImageRemove}
                    disabled={isAnalyzing}
                    className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>{strings.removeImage}</span>
                  </button>
                </div>
              )}
            </div>

            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl bg-[#FAF8F5] p-3.5 text-sm text-[#141413]">
              <input
                type="checkbox"
                checked={userConsented}
                onChange={(e) => onConsentChange(e.target.checked)}
                disabled={isAnalyzing}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#0F766E]"
              />
              <span className="leading-snug">{strings.consentLabel}</span>
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-[#F5C2C2] bg-[#FEF2F2] p-3.5 text-base font-medium text-[#991B1B]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onAnalyzeSubmit}
              disabled={isAnalyzing}
              className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#141413] px-5 py-3.5 text-lg font-bold text-white transition-transform active:scale-[0.99] hover:bg-[#2B2B29] disabled:opacity-70"
            >
              {isAnalyzing && (
                <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
              )}
              <span>{isAnalyzing ? strings.analyzingBtn : strings.analyzeBtn}</span>
            </button>

            {isAnalyzing && (
              <p aria-live="polite" className="text-center text-sm font-medium text-[#4A4741]">
                {strings.analyzingStatus}
              </p>
            )}

            <p className="text-sm text-[#4A4741]">{strings.privacyRule}</p>
          </div>

          <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-[#141413]">{strings.sampleTitle}</h3>
              <span className="text-xs text-[#4A4741]">{strings.sampleNote}</span>
            </div>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {SAMPLE_SCENARIOS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => onLoadSample(sample.message[language], sample.category)}
                  className="min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[#FAF8F5] px-3.5 py-2 text-left text-sm font-semibold text-[#141413] transition-colors hover:bg-[#F3EFE8] disabled:opacity-60"
                >
                  {sample.label[language]}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
