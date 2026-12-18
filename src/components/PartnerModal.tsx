import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, X } from 'lucide-react';
import { HYDERABAD_LOCATIONS } from '../data/citraahaData';
import {
  validatePartnerInquiry,
  type PartnerInquiryInput,
} from '../utils/scrollytelling';
import { CitraahaIconSvg, CitraahaWordmark } from './CitraahaBrand';

export type ModalMode =
  | null
  | { type: 'inquiry'; intent: PartnerInquiryInput['intent'] }
  | { type: 'locations' };

interface PartnerModalProps {
  mode: ModalMode;
  onClose: () => void;
}

const INTENT_LABELS: Record<PartnerInquiryInput['intent'], string> = {
  'mall-airport': 'Mall & Airport Partnership',
  'corporate-events': 'Corporate & Private Event Kiosk',
  general: 'Bring Citraaha to Your Space',
};

export const PartnerModal: React.FC<PartnerModalProps> = ({ mode, onClose }) => {
  const [form, setForm] = useState<PartnerInquiryInput>({
    intent: 'general',
    fullName: '',
    email: '',
    phone: '',
    venueName: '',
    city: 'Hyderabad',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof PartnerInquiryInput, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (mode?.type === 'inquiry') {
      setForm((prev) => ({ ...prev, intent: mode.intent }));
      setErrors({});
      setSubmitted(false);
    }
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePartnerInquiry(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="citraaha-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-[#071321]/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0D2036] border border-[#0D253F]/12 dark:border-white/15 shadow-2xl p-6 sm:p-8 text-[#0D253F] dark:text-[#F8FAFC]"
      >
        {/* Top Modal Bar */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <CitraahaIconSvg size={20} />
              <CitraahaWordmark size="sm" />
            </div>
            <h3
              id="citraaha-modal-title"
              className="font-display font-extrabold text-2xl sm:text-3xl text-[#0D253F] dark:text-white"
            >
              {mode.type === 'locations'
                ? 'Find Citraaha in Hyderabad'
                : INTENT_LABELS[form.intent]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#0D253F]/12 dark:border-white/15 text-[#3B536E] dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode 1: Hyderabad Kiosk Directory */}
        {mode.type === 'locations' ? (
          <div className="space-y-4">
            <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] leading-relaxed">
              Visit any of our woven-jute architectural kiosks across Hyderabad for cold-pressed Valencia juice and complimentary roasted almonds.
            </p>
            <div className="space-y-3">
              {HYDERABAD_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-2xl p-4 bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/8 dark:border-white/10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display font-bold text-base text-[#0D253F] dark:text-white">
                      {loc.name}
                    </h4>
                    <span className="font-mono-tech text-[11px] text-[#F47B16] dark:text-[#FF861F]">
                      {loc.coordinates}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#3B536E] dark:text-[#B8D0EB]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#1E5AA8] dark:text-[#4D94FF]" />
                      {loc.district}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#F47B16]" />
                      {loc.hours}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#3B536E] dark:text-[#B8D0EB]/90">
                    {loc.accessNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : submitted ? (
          /* Mode 2A: Submitted Confirmation State */
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F47B16]/14 text-[#F47B16] dark:text-[#FF861F] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display font-bold text-2xl text-[#0D253F] dark:text-white">
              Inquiry Received
            </h4>
            <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#0D253F] dark:text-white">{form.fullName}</strong>. Our Hyderabad architectural deployment team has logged your request for{' '}
              <strong className="text-[#0D253F] dark:text-white">{form.venueName}</strong> and will reach out to{' '}
              <span className="font-mono-tech">{form.email}</span> within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-3 rounded-xl bg-[#0D253F] dark:bg-[#FF861F] text-white text-sm font-semibold hover:bg-[#1E5AA8] dark:hover:bg-[#F47B16] transition-colors cursor-pointer"
            >
              Return to Citraaha
            </button>
          </div>
        ) : (
          /* Mode 2B: Validated Partner Inquiry Form */
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Intent selector */}
            <div>
              <span className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1.5">
                Partnership Format
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'mall-airport', label: 'Mall / Airport' },
                    { id: 'corporate-events', label: 'Private Event' },
                    { id: 'general', label: 'Lobby / Plaza' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, intent: opt.id }))}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      form.intent === opt.id
                        ? 'bg-[#F47B16] border-[#F47B16] text-white'
                        : 'bg-[#FAF8F5] dark:bg-[#071321] border-[#0D253F]/10 dark:border-white/12 text-[#3B536E] dark:text-[#B8D0EB]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="partner-name"
                  className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="partner-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fullName: e.target.value }))
                  }
                  placeholder="Ananya Reddy"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 text-sm focus:outline-2 focus:outline-[#F47B16]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#C62828] dark:text-[#FCA5A5]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="partner-email"
                  className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1"
                >
                  Email Address *
                </label>
                <input
                  id="partner-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="name@company.in"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 text-sm focus:outline-2 focus:outline-[#F47B16]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#C62828] dark:text-[#FCA5A5]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="partner-phone"
                  className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1"
                >
                  Phone Number *
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="+91 98490 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 text-sm focus:outline-2 focus:outline-[#F47B16]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#C62828] dark:text-[#FCA5A5]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="partner-venue"
                  className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1"
                >
                  Space / Venue Name *
                </label>
                <input
                  id="partner-venue"
                  type="text"
                  value={form.venueName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, venueName: e.target.value }))
                  }
                  placeholder="Jubilee Atrium / Villa Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 text-sm focus:outline-2 focus:outline-[#F47B16]"
                />
                {errors.venueName && (
                  <p className="mt-1 text-xs text-[#C62828] dark:text-[#FCA5A5]">
                    {errors.venueName}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="partner-notes"
                className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1"
              >
                Footprint & Event Notes (Optional)
              </label>
              <textarea
                id="partner-notes"
                rows={3}
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                placeholder="Share expected daily footfall, preferred dates, or atrium location..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 text-sm focus:outline-2 focus:outline-[#F47B16]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#3B536E] dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#F47B16] hover:bg-[#D96200] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Partnership Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
