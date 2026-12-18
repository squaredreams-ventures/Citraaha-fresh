import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HeroTeardrop3D } from './HeroTeardrop3D';
import { CitraahaWordmark } from './CitraahaBrand';

interface HeroFoldProps {
  isDark: boolean;
}

export const HeroFold: React.FC<HeroFoldProps> = ({ isDark }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const [scrollVal, setScrollVal] = React.useState(0);

  React.useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setScrollVal(latest);
    });
  }, [scrollYProgress]);

  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -32]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] pt-22 pb-8 px-5 sm:px-8 flex flex-col items-center justify-between mesh-gradient-hero overflow-hidden transition-colors duration-300"
    >
      {/* Focused radial luminous backdrop directly behind the 3D glass-and-juice C-A-colon emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,152,48,0.22)_0%,rgba(30,90,168,0.08)_52%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,134,31,0.26)_0%,rgba(77,148,255,0.14)_52%,transparent_72%)] blur-2xl"
      />

      {/* Quiet metadata kicker (unboxed text per Zero-Pill discipline) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono-tech text-[#1E5AA8] dark:text-[#4D94FF] tracking-wide pt-1">
        <span>Hyderabad, India</span>
        <span aria-hidden="true">·</span>
        <span>Cold-Pressed Valencia</span>
        <span aria-hidden="true">·</span>
        <span>100% Visible Ritual</span>
      </div>

      {/* Center Stage: 3D Sculptural Teardrop Reveal + Wordmark & Headline */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center my-auto py-2">
        <div className="w-full max-w-[420px] mx-auto">
          <HeroTeardrop3D isDark={isDark} scrollProgress={scrollVal} />
        </div>

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-1 flex flex-col items-center"
        >
          <CitraahaWordmark size="lg" className="mb-3" />

          <h1 className="font-display font-extrabold text-[clamp(2rem,4.1vw,3.45rem)] leading-[1.06] text-[#0D253F] dark:text-[#F8FAFC] max-w-3xl">
            Pure Valencia. Full Transparency.{' '}
            <span className="text-[#F47B16] dark:text-[#FF861F]">
              Zero Hidden Drama.
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#3B536E] dark:text-[#B8D0EB] max-w-xl leading-relaxed font-medium">
            Cold-pressed before your eyes with clinical hygiene and craft theatricality.
          </p>
        </motion.div>
      </div>

      {/* Minimalist vertical scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 pt-2">
        <a
          href="#origin"
          aria-label="Scroll to Global Harvest"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono-tech text-[#0D253F]/65 dark:text-[#B8D0EB]/80 hover:text-[#F47B16] dark:hover:text-[#FF861F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B16] rounded"
        >
          <span>Scroll to trace the two dots</span>
          <span className="w-5 h-8 rounded-full border border-[#0D253F]/20 dark:border-white/20 flex items-start justify-center p-1">
            <ArrowDown className="w-3 h-3 text-[#F47B16] dark:text-[#FF861F] animate-scroll-cue" />
          </span>
        </a>
      </div>
    </section>
  );
};
