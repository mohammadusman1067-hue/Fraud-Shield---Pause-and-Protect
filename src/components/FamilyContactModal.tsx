import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { TrustedContact } from '../types';
import type { UIStrings } from '../data/guidance';

interface FamilyContactModalProps {
  isOpen: boolean;
  initialContact: TrustedContact | null;
  onSave: (contact: TrustedContact) => void;
  onRemove: () => void;
  onClose: () => void;
  strings: UIStrings;
}

export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  return null;
}

export function FamilyContactModal({
  isOpen,
  initialContact,
  onSave,
  onRemove,
  onClose,
  strings,
}: FamilyContactModalProps) {
  const [name, setName] = useState(initialContact?.name ?? '');
  const [phone, setPhone] = useState(initialContact?.phone ?? '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialContact?.name ?? '');
      setPhone(initialContact?.phone ?? '');
      setError('');
    }
  }, [isOpen, initialContact]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeIndianPhone(phone);
    if (!normalized) {
      setError(strings.errorInvalidPhone);
      return;
    }
    onSave({
      name: name.trim(),
      phone: normalized,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="family-modal-title"
    >
      <div className="w-full max-w-md rounded-t-2xl border border-[var(--border-hairline)] bg-white p-6 shadow-xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <h2 id="family-modal-title" className="text-xl font-bold text-[#141413]">
            {strings.familyModalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.cancelBtn}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#4A4741] hover:bg-[#F3EFE8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-base text-[#4A4741]">{strings.familyModalDesc}</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="family-name-input"
              className="block text-base font-semibold text-[#141413]"
            >
              {strings.familyNameLabel}
            </label>
            <input
              id="family-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={strings.familyNamePlaceholder}
              maxLength={60}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-base text-[#141413] placeholder:text-[#78736A] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="family-phone-input"
              className="block text-base font-semibold text-[#141413]"
            >
              {strings.familyPhoneLabel}
            </label>
            <div className="mt-1.5 flex items-center rounded-xl border border-[#CFC8BC] bg-white focus-within:border-[#0F766E]">
              <span className="border-r border-[#E2DDD5] px-3.5 py-3 text-base font-semibold text-[#4A4741]">
                +91
              </span>
              <input
                id="family-phone-input"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                placeholder={strings.familyPhonePlaceholder}
                className="min-h-[48px] w-full rounded-r-xl bg-transparent px-3.5 py-2.5 text-base text-[#141413] placeholder:text-[#78736A] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-semibold text-[#B91C1C]">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="submit"
              className="min-h-[50px] w-full rounded-xl bg-[#0F766E] px-5 py-3 text-base font-bold text-white transition-transform active:scale-[0.99] hover:bg-[#0D625B]"
            >
              {strings.familySaveBtn}
            </button>

            {initialContact && (
              <button
                type="button"
                onClick={() => {
                  onRemove();
                  onClose();
                }}
                className="min-h-[46px] w-full rounded-xl border border-[#E2DDD5] bg-white px-4 py-2.5 text-base font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]"
              >
                {strings.familyRemoveBtn}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] w-full rounded-xl px-4 py-2.5 text-base font-semibold text-[#4A4741] hover:bg-[#F3EFE8]"
            >
              {strings.cancelBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
