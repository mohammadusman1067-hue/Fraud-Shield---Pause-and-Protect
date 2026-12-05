export type Language = 'en' | 'hi' | 'kn';

export type EmergencyCategory =
  | 'digital_arrest'
  | 'bank_kyc'
  | 'payment_scam'
  | 'suspicious_link';

export type ScamCategory =
  | EmergencyCategory
  | 'legitimate_or_unclear';

export type RiskLevel = 'low' | 'medium' | 'high';
export type ConfidenceLevel = 'low' | 'medium' | 'high';

export type TacticKey =
  | 'authority_impersonation'
  | 'fear_manipulation'
  | 'artificial_urgency'
  | 'isolation_secrecy'
  | 'financial_pressure'
  | 'sensitive_info_request';

export interface PsychologicalTactic {
  tacticKey: TacticKey;
  title: string;
  plainExplanation: string;
}

export interface SuspiciousPhrase {
  phrase: string;
  concernReason: string;
}

export interface SourceReference {
  title: string;
  detail: string;
  url: string;
}

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  riskSummary: string;
  confidence: ConfidenceLevel;
  confidenceReason: string;
  needsClarification: boolean;
  clarificationPrompt: string;
  clarificationQuestions: string[];
  scamCategory: ScamCategory;
  whatTheyWantYouToBelieve: string;
  psychologicalTactics: PsychologicalTactic[];
  suspiciousPhrases: SuspiciousPhrase[];
  immediateActions: string[];
  independentVerification: string;
  spokenExitScript: string;
  safetyCaveat: string;
  verifiedFacts: string[];
  sourceReferences: SourceReference[];
  analyzedAt: string;
  inputSummary: string;
}

export interface TrustedContact {
  name: string;
  phone: string;
}

export interface AnalyzeRequestPayload {
  messageText?: string;
  imageBase64?: string;
  imageMimeType?: string;
  language: Language;
  scenarioHint?: EmergencyCategory;
  userConsented: boolean;
}
