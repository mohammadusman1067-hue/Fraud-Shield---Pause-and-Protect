import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  OctagonAlert,
  PhoneCall,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language, ScamAnalysisResult, TrustedContact } from '../types';
import type { UIStrings } from '../data/guidance';
import { useSpeech } from '../hooks/useSpeech';

interface InterventionScreenProps {
  language: Language;
  result: ScamAnalysisResult;
  isPresetMode: boolean;
  trustedContact: TrustedContact | null;
  strings: UIStrings;
  onBackHome: () => void;
  onAddMoreContext: () => void;
  onAlertFamily: () => void;
}

export function InterventionScreen({
  language,
  result,
  isPresetMode,
  trustedContact,
  strings,
  onBackHome,
  onAddMoreContext,
  onAlertFamily,
}: InterventionScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const { isSpeaking, isSupported, speak, stop } = useSpeech(language);

  useEffect(() => {
    setStepIndex(0);
  }, [result]);

  const actions = result.immediateActions.length > 0
    ? result.immediateActions
    : [strings.stopBannerSub];
  const currentStep = Math.min(stepIndex, actions.length - 1);

  const riskStyles = {
    high: {
      container: 'border-[#F5C2C2] bg-[#FEF2F2]',
      titleColor: 'text-[#991B1B]',
      label: strings.riskLabels.high,
      Icon: ShieldAlert,
    },
    medium: {
      container: 'border-[#FDE68A] bg-[#FFFBEB]',
      titleColor: 'text-[#92400E]',
      label: strings.riskLabels.medium,
      Icon: AlertTriangle,
    },
    low: {
      container: 'border-[#99F6E4] bg-[#F0FDFA]',
      titleColor: 'text-[#115E59]',
      label: strings.riskLabels.low,
      Icon: CheckCircle2,
    },
  }[result.riskLevel];

  const RiskIcon = riskStyles.Icon;

  const confidenceLabel = strings.confidenceLabels[result.confidence];

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stop();
    } else {
      const fullSpokenText = `${actions[currentStep]} ${result.spokenExitScript}`;
      speak(fullSpokenText);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-5 sm:px-6">
      {/* 1. Prominent STOP Banner */}
      <section
        role="alert"
        className="rounded-2xl bg-[#B91C1C] p-5 text-white sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <OctagonAlert className="mt-0.5 h-8 w-8 shrink-0 text-white" aria-hidden="true" />
          <div>
            <h1 className="text-xl font-bold leading-snug tracking-tight sm:text-2xl">
              {strings.stopBannerMain}
            </h1>
            <p className="mt-1 text-base text-white/95">{strings.stopBannerSub}</p>
          </div>
        </div>
      </section>

      {/* 2. Separate Risk Level vs Confidence Indicator */}
      <section
        aria-label={strings.riskTitle}
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className={`rounded-2xl border p-4 sm:p-5 ${riskStyles.container}`}>
          <div className="text-xs font-semibold text-[#4A4741]">
            {strings.riskTitle}
          </div>
          <div className={`mt-1.5 flex items-center gap-2 text-lg font-bold ${riskStyles.titleColor}`}>
            <RiskIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{riskStyles.label}</span>
          </div>
          <p className="mt-2 text-base text-[#141413]">{result.riskSummary}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-4 sm:p-5">
          <div className="text-xs font-semibold text-[#4A4741]">
            {strings.confidenceTitle}
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-lg font-bold text-[#141413]">
            <HelpCircle className="h-5 w-5 shrink-0 text-[#4A4741]" aria-hidden="true" />
            <span>{confidenceLabel}</span>
          </div>
          <p className="mt-2 text-base text-[#4A4741]">{result.confidenceReason}</p>
        </div>
      </section>

      {/* 3. Clarification Prompt (when screenshot unreadable or context insufficient) */}
      {result.needsClarification && (
        <section className="mt-5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 sm:p-6">
          <h2 className="text-xl font-bold text-[#78350F]">
            {strings.clarificationTitle}
          </h2>
          {result.clarificationPrompt && (
            <p className="mt-2 text-base text-[#141413]">{result.clarificationPrompt}</p>
          )}
          {result.clarificationQuestions.length > 0 && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base text-[#141413]">
              {result.clarificationQuestions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          )}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                stop();
                onAddMoreContext();
              }}
              className="min-h-[48px] rounded-xl bg-[#141413] px-5 py-2.5 text-base font-bold text-white hover:bg-[#2B2B29]"
            >
              {strings.addMoreContextBtn}
            </button>
          </div>
        </section>
      )}

      {/* 4. One Immediate Action At A Time */}
      <section
        aria-labelledby="immediate-action-heading"
        className="mt-5 rounded-2xl border border-[#141413] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="immediate-action-heading" className="text-sm font-bold text-[#0F766E]">
            {strings.oneActionEyebrow}
          </h2>
          <span className="tabular-nums text-sm font-semibold text-[#4A4741]">
            {strings.stepCounter} {currentStep + 1} / {actions.length}
          </span>
        </div>

        <p className="mt-3 text-xl font-bold leading-snug text-[#141413] sm:text-2xl">
          {actions[currentStep]}
        </p>

        {actions.length > 1 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[#FAF8F5] px-4 py-2 text-base font-semibold text-[#141413] hover:bg-[#F3EFE8] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>{strings.prevStepBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.min(actions.length - 1, prev + 1))}
              disabled={currentStep === actions.length - 1}
              className="flex min-h-[46px] items-center gap-1.5 rounded-xl bg-[#141413] px-5 py-2 text-base font-bold text-white hover:bg-[#2B2B29] disabled:opacity-40"
            >
              <span>{strings.nextStepBtn}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* 5. Spoken Exit Script + Optional Text-to-Speech */}
      <section className="mt-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#115E59]">{strings.spokenScriptTitle}</h2>
        <p className="mt-1 text-sm text-[#4A4741]">{strings.spokenScriptHint}</p>

        <blockquote className="mt-3 text-xl font-bold leading-relaxed text-[#141413]">
          “{result.spokenExitScript}”
        </blockquote>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {isSupported ? (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className="flex min-h-[48px] items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-base font-bold text-white transition-transform active:scale-[0.99] hover:bg-[#0D625B]"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{strings.stopListenBtn}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{strings.listenBtn}</span>
                </>
              )}
            </button>
          ) : (
            <p className="text-sm text-[#4A4741]">{strings.ttsUnavailable}</p>
          )}
        </div>
      </section>

      {/* 6. Primary Emergency Buttons: WhatsApp Family Alert + Return Home */}
      <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            stop();
            onAlertFamily();
          }}
          className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F766E] px-5 py-3.5 text-base font-bold text-white transition-transform active:scale-[0.99] hover:bg-[#0D625B]"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            {trustedContact ? strings.alertFamilyBtn : strings.setupFamilyFirstBtn}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            stop();
            onBackHome();
          }}
          className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#141413] bg-white px-5 py-3.5 text-base font-bold text-[#141413] transition-colors hover:bg-[#F3EFE8]"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{strings.backHomeBtn}</span>
        </button>
      </section>

      {/* 7. Psychological Tactic Explanation & Evidence Phrases */}
      <div className="mt-8 space-y-6 border-t border-[var(--border-hairline)] pt-6">
        <section>
          <h2 className="text-lg font-bold text-[#141413]">{strings.whatTheyWantTitle}</h2>
          <p className="mt-1.5 text-base text-[#141413]">{result.whatTheyWantYouToBelieve}</p>
        </section>

        {result.psychologicalTactics.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-[#141413]">{strings.tacticsTitle}</h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {result.psychologicalTactics.map((tactic, idx) => (
                <div
                  key={`${tactic.tacticKey}-${idx}`}
                  className="rounded-xl border border-[var(--border-hairline)] bg-white p-4"
                >
                  <div className="text-base font-bold text-[#141413]">{tactic.title}</div>
                  <p className="mt-1.5 text-base text-[#4A4741]">{tactic.plainExplanation}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-lg font-bold text-[#141413]">
            {strings.suspiciousPhrasesTitle}
          </h2>
          {result.suspiciousPhrases.length > 0 ? (
            <div className="mt-3 space-y-2.5">
              {result.suspiciousPhrases.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-hairline)] bg-white p-4"
                >
                  <div className="text-base font-bold text-[#991B1B]">“{item.phrase}”</div>
                  <p className="mt-1 text-base text-[#4A4741]">{item.concernReason}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 text-base text-[#4A4741]">{strings.noPhrasesFound}</p>
          )}
        </section>

        {/* 8. Independent Verification, Official Sources & Caveat */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#141413]">
            <PhoneCall className="h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <span>{strings.exitAndVerifyTitle}</span>
          </h2>
          <p className="mt-2 text-base text-[#141413]">{result.independentVerification}</p>

          {result.verifiedFacts.length > 0 && (
            <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
              <h3 className="text-base font-bold text-[#141413]">
                {strings.verifiedFactsTitle}
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base text-[#141413]">
                {result.verifiedFacts.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>
            </div>
          )}

          {result.sourceReferences.length > 0 && (
            <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
              <h3 className="text-base font-bold text-[#141413]">{strings.sourcesTitle}</h3>
              <div className="mt-2.5 space-y-2.5">
                {result.sourceReferences.map((source, idx) => (
                  <div key={idx} className="text-sm text-[#4A4741]">
                    <div className="font-bold text-[#141413]">
                      {source.title}
                      {source.url && (
                        <>
                          {' · '}
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#0F766E] underline"
                          >
                            <span>{source.url.replace('https://', '')}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </>
                      )}
                    </div>
                    <p className="mt-0.5">{source.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-sm text-[#4A4741]">
            <span className="font-bold text-[#141413]">{strings.caveatLabel}: </span>
            <span>{result.safetyCaveat}</span>
          </div>

          {isPresetMode && (
            <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
              <button
                type="button"
                onClick={() => {
                  stop();
                  onAddMoreContext();
                }}
                className="min-h-[46px] rounded-xl border border-[var(--border-hairline)] bg-[#FAF8F5] px-4 py-2 text-base font-semibold text-[#141413] hover:bg-[#F3EFE8]"
              >
                {strings.addMoreContextBtn}
              </button>
            </div>
          )}
        </section>

        <p className="text-center text-sm font-semibold text-[#4A4741]">
          {strings.helplineBanner}
        </p>
      </div>
    </main>
  );
}
