import React from 'react';
import { ArrowUpRight, Building2, CalendarHeart, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { CitraahaIconSvg, CitraahaWordmark } from './CitraahaBrand';

interface PartnerFooterFoldProps {
  onOpenInquiry: (intent: 'mall-airport' | 'corporate-events') => void;
  onOpenLocations: () => void;
  onOpenFeedback: () => void;
  onOpenQrStandee: () => void;
}

export const PartnerFooterFold: React.FC<PartnerFooterFoldProps> = ({
  onOpenInquiry,
  onOpenLocations,
  onOpenFeedback,
  onOpenQrStandee,
}) => {
  return (
    <footer className="relative py-24 sm:py-32 px-5 sm:px-8 mesh-gradient-cobalt text-white overflow-hidden">
      {/* Subtle warm citrus ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,134,31,0.22),transparent_70%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <p className="font-mono-tech text-xs text-[#FFD89B] mb-4">
          Hyderabad · Architectural Fresh Citrus Experience
        </p>

        <h2 className="font-display font-extrabold text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.06] text-white max-w-3xl mx-auto">
          Bring Pure Transparency to Your Space.
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#B8D0EB] max-w-xl mx-auto leading-relaxed">
          Partner with Citraaha for permanent retail atriums, airport concourses, private celebrations, or visit a glowing teardrop kiosk in Hyderabad today.
        </p>

        {/* Three Clean Inquiry & Experience Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenInquiry('mall-airport')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#F47B16] hover:bg-[#D96200] text-white font-semibold text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer glass-sheen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span>Mall & Airport Partnerships</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry('corporate-events')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/18 text-white font-semibold text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF861F]"
          >
            <CalendarHeart className="w-4 h-4 shrink-0 text-[#FFD89B]" />
            <span>Corporate & Private Events</span>
          </button>

          <button
            type="button"
            onClick={onOpenLocations}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/6 hover:bg-white/14 border border-white/15 text-[#E2ECF7] hover:text-white font-semibold text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF861F]"
          >
            <MapPin className="w-4 h-4 shrink-0 text-[#FF861F]" />
            <span>Find a Citraaha Kiosk in Hyderabad</span>
          </button>
        </div>

        {/* Clean Unboxed Counter Feedback & QR Standee Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
          <a
            href="#/feedback"
            onClick={(e) => {
              e.preventDefault();
              onOpenFeedback();
            }}
            className="text-[#FFD89B] hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
          >
            Leave Tasting Feedback &amp; Claim Stickers
          </a>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <a
            href="#/qr-standee"
            onClick={(e) => {
              e.preventDefault();
              onOpenQrStandee();
            }}
            className="text-[#B8D0EB] hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
          >
            Printable Counter QR Standee
          </a>
        </div>

        {/* Subtle Animated Teardrop Icon + Citraaha Wordmark Sign-Off */}
        <div className="mt-16 pt-10 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="inline-flex items-center gap-3">
            <motion.div
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <CitraahaIconSvg size={32} variant="glass-juice" />
            </motion.div>
            <CitraahaWordmark size="md" inverted />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#B8D0EB]">
            <span>Hyderabad, Telangana</span>
            <span aria-hidden="true">·</span>
            <span>Egypt & South Africa Valencia Supply</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Citraaha</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
