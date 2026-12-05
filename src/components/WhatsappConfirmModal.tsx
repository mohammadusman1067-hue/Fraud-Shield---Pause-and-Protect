import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import type { TrustedContact } from '../types';
import type { UIStrings } from '../data/guidance';

interface WhatsappConfirmModalProps {
  isOpen: boolean;
  contact: TrustedContact | null;
  message: string;
  onClose: () => void;
  strings: UIStrings;
}

export function WhatsappConfirmModal({
  isOpen,
  contact,
  message,
  onClose,
  strings,
}: WhatsappConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !contact) return null;

  const whatsappUrl = `https://wa.me/91${encodeURIComponent(contact.phone)}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-confirm-title"
    >
      <div className="w-full max-w-md rounded-t-2xl border border-[var(--border-hairline)] bg-white p-6 shadow-xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <h2 id="whatsapp-confirm-title" className="text-xl font-bold text-[#141413]">
            {strings.whatsappModalTitle}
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

        <p className="mt-2 text-base text-[#4A4741]">{strings.whatsappModalDesc}</p>

        <div className="mt-4 space-y-3 rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4">
          <div>
            <div className="text-xs font-semibold text-[#4A4741]">
              {strings.whatsappToLabel}
            </div>
            <div className="mt-0.5 text-base font-bold text-[#141413]">
              {contact.name ? `${contact.name} · ` : ''}+91 {contact.phone}
            </div>
          </div>

          <div className="border-t border-[#E2DDD5] pt-3">
            <div className="text-xs font-semibold text-[#4A4741]">
              {strings.whatsappMessageLabel}
            </div>
            <p className="mt-1 text-base text-[#141413]">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-base font-bold text-white transition-transform active:scale-[0.99] hover:bg-[#0D625B]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{strings.whatsappConfirmBtn}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] w-full rounded-xl px-4 py-2.5 text-base font-semibold text-[#4A4741] hover:bg-[#F3EFE8]"
          >
            {strings.cancelBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
