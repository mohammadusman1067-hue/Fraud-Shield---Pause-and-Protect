import { Phone, ShieldCheck } from 'lucide-react';
import type { Language, TrustedContact } from '../types';
import type { UIStrings } from '../data/guidance';

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  trustedContact: TrustedContact | null;
  onOpenFamilyModal: () => void;
  onGoHome: () => void;
  strings: UIStrings;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
];

export function TopBar({
  language,
  onLanguageChange,
  trustedContact,
  onOpenFamilyModal,
  onGoHome,
  strings,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex min-h-[44px] shrink-0 items-center gap-2 text-left text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <ShieldCheck className="h-6 w-6 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight">
            {strings.appName}
          </span>
        </button>

        <div
          role="group"
          aria-label="Language"
          className="flex shrink-0 items-center rounded-lg border border-[var(--border-hairline)] bg-white p-0.5"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = language === option.code;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => onLanguageChange(option.code)}
                aria-pressed={active}
                className={`min-h-[38px] whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F766E] sm:px-3 ${
                  active
                    ? 'bg-[#141413] text-white'
                    : 'text-[#4A4741] hover:text-[#141413]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenFamilyModal}
          className="flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-white px-3 py-2 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <span className="hidden sm:inline">{strings.familyContactBtn}</span>
          {trustedContact && (
            <span className="text-xs font-medium text-[#0F766E]">
              · {strings.familySavedLabel}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
