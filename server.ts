import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  Language,
  ScamAnalysisResult,
  ScamCategory,
  SourceReference,
} from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_TEXT_LENGTH = 5000;

const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'Simple, calming everyday English (suitable for elderly Indian citizens)',
  hi: 'Simple, calming everyday Hindi in Devanagari script (सरल, शांत हिंदी भाषा)',
  kn: 'Simple, calming everyday Kannada in Kannada script (ಸರಳ, ಶಾಂತ ಕನ್ನಡ ಭಾಷೆ)',
};

const VERIFIED_SOURCES: Record<Language, Record<string, SourceReference>> = {
  en: {
    i4c: {
      title: 'MHA / Indian Cyber Crime Coordination Centre (I4C)',
      detail: 'No law in India allows "Digital Arrest". Police, CBI, ED, or courts never arrest or verify money over video calls.',
      url: 'https://cybercrime.gov.in',
    },
    helpline: {
      title: 'National Cybercrime Helpline — Dial 1930',
      detail: 'Official 24x7 Indian government helpline for reporting cyber fraud and freezing stolen funds quickly.',
      url: 'https://cybercrime.gov.in',
    },
    rbi: {
      title: 'Reserve Bank of India (RBI) Public Advisory',
      detail: 'Banks never ask for OTP, PIN, CVV, or passwords, and never send clickable KYC update links by SMS or WhatsApp.',
      url: 'https://www.rbi.org.in',
    },
  },
  hi: {
    i4c: {
      title: 'गृह मंत्रालय / भारतीय साइबर अपराध समन्वय केंद्र (I4C)',
      detail: 'भारतीय कानून में "डिजिटल अरेस्ट" जैसा कोई नियम नहीं है। पुलिस, CBI, ED या कोर्ट कभी वीडियो कॉल पर गिरफ्तारी या पैसे की मांग नहीं करते।',
      url: 'https://cybercrime.gov.in',
    },
    helpline: {
      title: 'राष्ट्रीय साइबर अपराध हेल्पलाइन — 1930 पर कॉल करें',
      detail: 'साइबर धोखाधड़ी की रिपोर्ट करने और पैसे बचाने के लिए भारत सरकार की आधिकारिक 24x7 हेल्पलाइन।',
      url: 'https://cybercrime.gov.in',
    },
    rbi: {
      title: 'भारतीय रिजर्व बैंक (RBI) जन-सलाह',
      detail: 'बैंक कभी OTP, PIN, CVV या पासवर्ड नहीं पूछते और न ही SMS या WhatsApp पर KYC अपडेट करने के लिए कोई लिंक भेजते हैं।',
      url: 'https://www.rbi.org.in',
    },
  },
  kn: {
    i4c: {
      title: 'ಗೃಹ ಸಚಿವಾಲಯ / ಭಾರತೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಮನ್ವಯ ಕೇಂದ್ರ (I4C)',
      detail: 'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ಪ್ರಕ್ರಿಯೆ ಇಲ್ಲ. ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಬಂಧನ ಅಥವಾ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
      url: 'https://cybercrime.gov.in',
    },
    helpline: {
      title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ — 1930 ಗೆ ಕರೆ ಮಾಡಿ',
      detail: 'ಸೈಬರ್ ವಂಚನೆಯನ್ನು ತಕ್ಷಣ ವರದಿ ಮಾಡಲು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ 24x7 ಸಹಾಯವಾಣಿ.',
      url: 'https://cybercrime.gov.in',
    },
    rbi: {
      title: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ಸಾರ್ವಜನಿಕ ಸಲಹೆ',
      detail: 'ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ ಮತ್ತು SMS ಅಥವಾ WhatsApp ಮೂಲಕ KYC ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
      url: 'https://www.rbi.org.in',
    },
  },
};

function getSourcesForCategory(category: ScamCategory, language: Language): SourceReference[] {
  const bank = VERIFIED_SOURCES[language];
  if (category === 'digital_arrest') {
    return [bank.i4c, bank.helpline];
  }
  if (category === 'bank_kyc' || category === 'payment_scam') {
    return [bank.rbi, bank.helpline];
  }
  return [bank.helpline, bank.rbi, bank.i4c];
}

function buildSystemInstruction(language: Language, scenarioHint?: string): string {
  return `You are Pause & Protect, a calm, trustworthy emergency safety assistant built specifically for elderly people, first-time smartphone users, and non-technical citizens in India.

TARGET OUTPUT LANGUAGE:
Write EVERY human-readable field strictly in: ${LANGUAGE_NAMES[language]}.
Avoid technical cybersecurity jargon (do not use terms like "phishing vector", "credential harvesting", "social engineering", or "payload"). Use warm, steady, plain everyday words that calm a frightened person.

CORE ANALYTICAL RULES:
1. Examine the pasted text and/or uploaded screenshot carefully.
2. Check specifically for these 6 manipulation signals:
   - Authority or institutional impersonation (Police, CBI, ED, NCB, Customs, TRAI, RBI, Bank official, Courier company)
   - Artificial urgency or fake countdown deadlines ("within 2 hours", "account blocked today", "immediate arrest")
   - Threats or intimidation ("warrant issued", "legal case", "police dispatch", "SIM disconnected")
   - Secrecy or isolation demands ("stay on video call", "do not tell family", "confidential investigation")
   - Financial pressure ("transfer to safe account", "verification deposit", "pay customs fee", "UPI collect")
   - Sensitive info requests (OTP, ATM/UPI PIN, CVV, Aadhaar, PAN, bank passwords, screen-sharing apps like AnyDesk/TeamViewer)
3. RISK LEVEL vs. CONFIDENCE (KEEP STRICTLY SEPARATE):
   - "riskLevel":
     - "high": Clear manipulation tactics, threats, impersonation, sensitive info demand, payment demand, or suspicious link.
     - "medium": Mild urgency, unusual request, or partial red flags without full clarity.
     - "low": No clear scam red flags observed (for example, a standard informational bank alert with no link, no threat, and no request for OTP/PIN/money) OR insufficient content to detect threats.
   - "confidence":
     - "high": The text or screenshot is completely legible and contains clear evidence for the assessment.
     - "medium": Partial text or somewhat limited context, but core intent is visible.
     - "low": Image is blurry, blank, cropped, unreadable, OR message is too short/ambiguous (e.g., "Call me urgent" with no sender/details).
4. UNCLEAR SCREENSHOT OR INSUFFICIENT CONTEXT RULE:
   - If an uploaded image is unreadable, blurry, blank, or has no visible message/call screen, OR if the pasted text is too short/ambiguous to assess safely:
     - Set "needsClarification" to true.
     - Set "confidence" to "low".
     - Do NOT guess or fabricate details that are not visible.
     - Provide a calm "clarificationPrompt" and 1-2 short "clarificationQuestions" asking what happened (e.g., who contacted them and whether money, a link, or an OTP was requested).
5. NO FALSE "100% SAFE" CLAIM:
   - Never claim a message is "definitely safe" or "100% genuine", even when riskLevel is "low".
   - Always set "safetyCaveat" to remind the user clearly that seeing no red flags here does not guarantee safety, and they should still verify through official channels.
6. PSYCHOLOGICAL TACTIC EXPLANATION:
   - Do not merely label the scam. Explain *how* the message tries to push the user emotionally (e.g., making them scared of police so they stop thinking clearly, or rushing them with a fake 2-hour deadline so they do not call their family).
7. EXACT EVIDENCE PHRASES:
   - Quote exact short phrases from the input in "suspiciousPhrases" and explain in one simple sentence why each phrase is concerning. (If no suspicious phrases exist, return an empty array.)
8. ONE IMMEDIATE ACTION FIRST + CATEGORY-SPECIFIC GUIDANCE:
   - Make "immediateActions[0]" the SINGLE most important thing to do RIGHT NOW (e.g., "Hang up the call right now and do not call back." or "Close this message and do not tap the link.").
   - Include 3 total concise steps tailored specifically to the scenario:
     - digital_arrest: Disconnect call immediately; remember India has NO "digital arrest"; verify or report via 1930 / cybercrime.gov.in.
     - bank_kyc: Close message without clicking links; never share OTP/PIN; call only the official number on the back of your bank card.
     - payment_scam: Cancel any UPI payment/collect request; remember entering UPI PIN only sends money; speak directly with the person on a trusted phone number.
     - suspicious_link: Do not tap unknown links or pay delivery/customs fees; do not install remote screen apps; check official courier website directly.
9. SPOKEN EXIT SCRIPT:
   - Keep "spokenExitScript" short (1-2 simple sentences, <= 25 words) so an elderly person can easily read it aloud or repeat it to end the call safely.
10. VERIFIED GROUNDING ONLY (NEVER INVENT LAWS OR NUMBERS):
   - Ground digital arrest guidance in the Indian Cyber Crime Coordination Centre (I4C / Ministry of Home Affairs) advisory: Indian law does NOT recognize "digital arrest", and police/CBI/ED/courts never conduct arrests or demand verification money on video calls.
   - Ground bank/KYC/UPI guidance in Reserve Bank of India (RBI) advisories: banks never ask for OTP, PIN, CVV, or passwords, and never send KYC update links over SMS/WhatsApp.
   - Only cite verified helpline 1930 and portal cybercrime.gov.in. NEVER invent IPC/BNS section numbers, court order codes, or unverified phone numbers.
${scenarioHint ? `\nUser tapped quick emergency context: ${scenarioHint}. Prioritize accurate checks relevant to this threat while staying strictly faithful to what is actually in the input.` : ''}`;
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    riskLevel: {
      type: Type.STRING,
      description: 'Must be exactly one of: low, medium, high',
    },
    riskSummary: {
      type: Type.STRING,
      description: 'Calm 1-2 sentence explanation of the risk level in plain language.',
    },
    confidence: {
      type: Type.STRING,
      description: 'Must be exactly one of: low, medium, high — distinct from riskLevel.',
    },
    confidenceReason: {
      type: Type.STRING,
      description: 'Plain 1-sentence reason explaining how clear or complete the evidence was.',
    },
    needsClarification: {
      type: Type.BOOLEAN,
      description: 'True only when image is unreadable/blurry or text lacks enough context to judge without guessing.',
    },
    clarificationPrompt: {
      type: Type.STRING,
      description: 'Gentle request for clearer screenshot or brief context if needsClarification is true; empty string otherwise.',
    },
    clarificationQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '1 to 2 simple questions to clarify unclear input when needsClarification is true.',
    },
    scamCategory: {
      type: Type.STRING,
      description: 'Must be one of: digital_arrest, bank_kyc, payment_scam, suspicious_link, legitimate_or_unclear',
    },
    whatTheyWantYouToBelieve: {
      type: Type.STRING,
      description: '1 calm sentence summarizing what the caller or message is trying to make the user believe.',
    },
    psychologicalTactics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          tacticKey: {
            type: Type.STRING,
            description: 'One of: authority_impersonation, fear_manipulation, artificial_urgency, isolation_secrecy, financial_pressure, sensitive_info_request',
          },
          title: {
            type: Type.STRING,
            description: 'Plain-language title of the psychological tactic.',
          },
          plainExplanation: {
            type: Type.STRING,
            description: 'Simple 1-2 sentence explanation of how this tactic pressures the user emotionally.',
          },
        },
        required: ['tacticKey', 'title', 'plainExplanation'],
      },
    },
    suspiciousPhrases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phrase: {
            type: Type.STRING,
            description: 'Exact short phrase quoted directly from the message or screenshot.',
          },
          concernReason: {
            type: Type.STRING,
            description: 'Simple explanation of why this phrase is a warning sign.',
          },
        },
        required: ['phrase', 'concernReason'],
      },
    },
    immediateActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '3 calm, clear action steps in priority order. Step 1 is the single immediate action to take right now.',
    },
    independentVerification: {
      type: Type.STRING,
      description: 'Clear instruction on how to hang up/exit and verify independently.',
    },
    spokenExitScript: {
      type: Type.STRING,
      description: 'Short, calm 1-2 sentence spoken script the user can say to end the call or reply safely.',
    },
    safetyCaveat: {
      type: Type.STRING,
      description: 'Transparent statement that automated checking cannot guarantee safety even if no red flags appear.',
    },
    verifiedFacts: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2-3 verified facts grounded strictly in I4C/MHA or RBI guidance.',
    },
  },
  required: [
    'riskLevel',
    'riskSummary',
    'confidence',
    'confidenceReason',
    'needsClarification',
    'clarificationPrompt',
    'clarificationQuestions',
    'scamCategory',
    'whatTheyWantYouToBelieve',
    'psychologicalTactics',
    'suspiciousPhrases',
    'immediateActions',
    'independentVerification',
    'spokenExitScript',
    'safetyCaveat',
    'verifiedFacts',
  ],
};

function normalizeEnum<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  if (typeof value === 'string') {
    const cleaned = value.trim().toLowerCase() as T;
    if (allowed.includes(cleaned)) {
      return cleaned;
    }
  }
  return fallback;
}

const app = express();
app.use(express.json({ limit: '6mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/analyze', async (req, res) => {
  try {
    const body = req.body ?? {};
    const userConsented = body.userConsented === true;
    if (!userConsented) {
      return res.status(400).json({
        error: 'Permission is required before analyzing your message or screenshot.',
        code: 'CONSENT_REQUIRED',
      });
    }

    const language: Language =
      body.language === 'hi' || body.language === 'kn' ? body.language : 'en';

    const messageText = typeof body.messageText === 'string' ? body.messageText.trim() : '';
    const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
    const imageMimeType = typeof body.imageMimeType === 'string' ? body.imageMimeType.trim() : '';
    const scenarioHint =
      typeof body.scenarioHint === 'string' &&
      ['digital_arrest', 'bank_kyc', 'payment_scam', 'suspicious_link'].includes(body.scenarioHint)
        ? body.scenarioHint
        : undefined;

    if (!messageText && !imageBase64) {
      return res.status(400).json({
        error: 'Please paste a message or upload a screenshot before checking.',
        code: 'EMPTY_INPUT',
      });
    }

    if (messageText.length > MAX_TEXT_LENGTH) {
      return res.status(400).json({
        error: `Please keep pasted text under ${MAX_TEXT_LENGTH} characters.`,
        code: 'TEXT_TOO_LONG',
      });
    }

    if (imageBase64) {
      if (!ALLOWED_MIME_TYPES.has(imageMimeType)) {
        return res.status(400).json({
          error: 'Only PNG, JPEG, and WebP screenshots are supported.',
          code: 'INVALID_IMAGE_TYPE',
        });
      }
      const estimatedBytes = Math.ceil((imageBase64.length * 3) / 4);
      if (estimatedBytes > MAX_IMAGE_BYTES) {
        return res.status(400).json({
          error: 'Screenshot must be 4 MB or smaller.',
          code: 'IMAGE_TOO_LARGE',
        });
      }
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return res.status(503).json({
        error:
          'Live AI checking is temporarily unavailable on this server. Please follow the verified emergency steps on screen or dial 1930 for official help.',
        code: 'AI_UNAVAILABLE',
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    if (cleanBase64) {
      parts.push({
        inlineData: {
          mimeType: imageMimeType,
          data: cleanBase64,
        },
      });
    }

    const promptLines = [
      'Analyze the provided content for scam indicators, psychological manipulation tactics, risk level, and evidence clarity.',
      messageText ? `User-pasted message:\n"""\n${messageText}\n"""` : 'No text was pasted; analyze the attached screenshot.',
      'Remember: if the screenshot is blurry, blank, or unreadable, or context is too ambiguous, set needsClarification=true and confidence="low" instead of guessing.',
    ];
    parts.push({ text: promptLines.join('\n\n') });

    let response;
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts },
          config: {
            systemInstruction: buildSystemInstruction(language, scenarioHint),
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        break;
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : '';
        const status = (err as { status?: number })?.status;
        if (status === 400 || status === 403 || msg.includes('INVALID_ARGUMENT') || msg.includes('API_KEY_INVALID')) {
          throw err;
        }
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 700));
        }
      }
    }

    if (!response) {
      throw lastError ?? new Error('Upstream Gemini request failed');
    }

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return res.status(502).json({
        error: 'The AI safety check returned an empty response. Please try again or call 1930 for urgent help.',
        code: 'EMPTY_AI_RESPONSE',
      });
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return res.status(502).json({
        error: 'The AI safety check could not format its answer properly. Please try again.',
        code: 'INVALID_AI_RESPONSE',
      });
    }

    const riskLevel = normalizeEnum(parsed.riskLevel, ['low', 'medium', 'high'] as const, 'medium');
    const confidence = normalizeEnum(parsed.confidence, ['low', 'medium', 'high'] as const, 'medium');
    const scamCategory = normalizeEnum(
      parsed.scamCategory,
      ['digital_arrest', 'bank_kyc', 'payment_scam', 'suspicious_link', 'legitimate_or_unclear'] as const,
      'legitimate_or_unclear',
    );

    const tacticsRaw = Array.isArray(parsed.psychologicalTactics) ? parsed.psychologicalTactics : [];
    const psychologicalTactics = tacticsRaw
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        tacticKey: normalizeEnum(
          item.tacticKey,
          [
            'authority_impersonation',
            'fear_manipulation',
            'artificial_urgency',
            'isolation_secrecy',
            'financial_pressure',
            'sensitive_info_request',
          ] as const,
          'artificial_urgency',
        ),
        title: typeof item.title === 'string' ? item.title : '',
        plainExplanation: typeof item.plainExplanation === 'string' ? item.plainExplanation : '',
      }))
      .filter((item) => item.title && item.plainExplanation);

    const phrasesRaw = Array.isArray(parsed.suspiciousPhrases) ? parsed.suspiciousPhrases : [];
    const suspiciousPhrases = phrasesRaw
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        phrase: typeof item.phrase === 'string' ? item.phrase : '',
        concernReason: typeof item.concernReason === 'string' ? item.concernReason : '',
      }))
      .filter((item) => item.phrase && item.concernReason);

    const immediateActions = (Array.isArray(parsed.immediateActions) ? parsed.immediateActions : [])
      .filter((step): step is string => typeof step === 'string' && step.trim().length > 0);

    const clarificationQuestions = (
      Array.isArray(parsed.clarificationQuestions) ? parsed.clarificationQuestions : []
    ).filter((q): q is string => typeof q === 'string' && q.trim().length > 0);

    const verifiedFacts = (Array.isArray(parsed.verifiedFacts) ? parsed.verifiedFacts : [])
      .filter((f): f is string => typeof f === 'string' && f.trim().length > 0);

    const result: ScamAnalysisResult = {
      riskLevel,
      riskSummary: typeof parsed.riskSummary === 'string' ? parsed.riskSummary : '',
      confidence,
      confidenceReason: typeof parsed.confidenceReason === 'string' ? parsed.confidenceReason : '',
      needsClarification: Boolean(parsed.needsClarification),
      clarificationPrompt:
        typeof parsed.clarificationPrompt === 'string' ? parsed.clarificationPrompt : '',
      clarificationQuestions,
      scamCategory,
      whatTheyWantYouToBelieve:
        typeof parsed.whatTheyWantYouToBelieve === 'string' ? parsed.whatTheyWantYouToBelieve : '',
      psychologicalTactics,
      suspiciousPhrases,
      immediateActions: immediateActions.length > 0 ? immediateActions : [
        'Stop replying and do not transfer any money or share any OTP.',
      ],
      independentVerification:
        typeof parsed.independentVerification === 'string' ? parsed.independentVerification : '',
      spokenExitScript:
        typeof parsed.spokenExitScript === 'string' ? parsed.spokenExitScript : '',
      safetyCaveat:
        typeof parsed.safetyCaveat === 'string'
          ? parsed.safetyCaveat
          : 'No automated tool can guarantee 100% safety. Always verify independently.',
      verifiedFacts,
      sourceReferences: getSourcesForCategory(scamCategory, language),
      analyzedAt: new Date().toISOString(),
      inputSummary: messageText
        ? messageText.slice(0, 120) + (messageText.length > 120 ? '...' : '')
        : 'Uploaded screenshot',
    };

    return res.json(result);
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : 'Unknown error';
    const errStatus = (error as { status?: number })?.status;
    console.error('Analyze endpoint error:', errStatus ?? 'ERR', errMsg);
    if (errStatus === 429 || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        error: 'The AI checking service is busy right now. Please wait a moment and try again, or follow the verified emergency steps.',
        code: 'RATE_LIMITED',
      });
    }
    if (errStatus === 400 || errMsg.includes('INVALID_ARGUMENT') || errMsg.includes('Unable to process input image')) {
      return res.status(400).json({
        error: 'This screenshot could not be read clearly. Please upload a clearer PNG or JPEG screenshot, or paste the message text.',
        code: 'UNREADABLE_IMAGE',
      });
    }
    return res.status(502).json({
      error: 'Could not reach the AI safety checker. Please follow the verified emergency steps or dial 1930 if someone is pressuring you.',
      code: 'UPSTREAM_ERROR',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pause & Protect server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
