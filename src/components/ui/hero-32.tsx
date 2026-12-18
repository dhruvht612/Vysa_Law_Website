// Watermelon UI hero-32 (npx shadcn add https://registry.watermelon.sh/r/hero-32.json), adapted for Vyas Law.
// Kept: full-height field, centred serif headline, staged spring entrances, glass pill + round phone action.
// Changed: in-hero nav removed (site header handles nav); sky photo replaced by local courthouse photography
// with burgundy grading; added animated architectural court SVG (Plate) layered behind content; added restrained
// ambient motion (slow photo zoom, light drift, grain, subtle parallax) and scroll-linked depth. Respects
// prefers-reduced-motion (static render, no scroll/ambient animation).
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react';
import { Phone } from 'lucide-react';
import React, { useRef } from 'react';
import { A } from '@/lib/router';
import { Plate } from '@/components/Plate';
import defaultCourthouse from '@/assets/hero-courthouse.jpg';

export interface Hero32Props {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  primaryActionText?: string;
  primaryActionTo?: string;
  phone?: string;
  phoneTel?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  backgroundPosition?: string;
}

export default function Hero32({
  eyebrow,
  title,
  subtitle,
  primaryActionText = 'Book a consultation',
  primaryActionTo = '/consultation',
  phone,
  phoneTel,
  backgroundImage,
  backgroundAlt = '',
  backgroundPosition,
}: Hero32Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Scroll depth (disabled when reduced motion is preferred)
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const drawingY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-8%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.15]);

  const initial = reduce ? false : 'hidden';
  const photoSrc = backgroundImage ?? defaultCourthouse;
  const photoAlt = backgroundImage ? backgroundAlt : 'Neoclassical courthouse columns in warm light';
  const photoPos = backgroundPosition ?? '50% 38%';

  // Staged entrance (kept from hero-32; headline stays readable immediately)
  const navVariants: Variants = {
    hidden: { opacity: 0, y: -24, filter: 'blur(8px)', scale: 0.97 },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, transition: { type: 'spring', damping: 24, stiffness: 120, duration: 0.6, delay: 0.15 } },
  };
  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 36, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', damping: 28, stiffness: 80, mass: 1.4, delay: 0.3 } },
  };
  const subtitleVariants: Variants = {
    hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', damping: 22, stiffness: 110, delay: 0.6 } },
  };
  const ctaVariants: Variants = {
    hidden: { opacity: 0, scale: 0.92, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 140, delay: 0.8 } },
  };

  return (
    <div ref={ref} className="relative -mt-[5.5rem] min-h-[100svh] w-full overflow-hidden bg-[#2a0f15] font-sans antialiased selection:bg-white/20">
      {/* 1. Courthouse photograph: graded, slow zoom, scroll parallax */}
      <motion.div className="pointer-events-none absolute inset-0 z-0 select-none" style={reduce ? undefined : { y: photoY, scale: photoScale }} aria-hidden="true">
        <motion.img
          className="absolute inset-0 h-full w-full object-cover hero-photo-grade"
          src={photoSrc}
          alt={photoAlt}
          style={{ objectPosition: photoPos }}
          fetchPriority="high"
          decoding="async"
          initial={reduce ? undefined : { scale: 1.06, opacity: 0 }}
          animate={reduce ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Burgundy colour grade + depth */}
        <div className="absolute inset-0 bg-[#4b1b26]/62 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a0f15]/55 via-[#4b1b26]/20 to-[#2a0f15]/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a0f15]/45 via-transparent to-[#2a0f15]/30" />
        {/* Vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 85% 75% at 50% 40%, transparent 0%, rgba(30,10,14,0.25) 55%, rgba(20,6,9,0.72) 100%)' }} />
      </motion.div>

      {/* 2. Ambient light drift + film grain (very subtle) */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <div className={`hero-light hero-light-a${reduce ? '' : ' hero-light-anim'}`} />
        <div className={`hero-light hero-light-b${reduce ? '' : ' hero-light-anim hero-light-anim-delay'}`} />
        <div className="hero-grain absolute inset-0" />
      </div>

      {/* 3. Animated architectural courthouse linework (emerges like a blueprint) */}
      <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex items-end justify-center px-2 sm:px-8" style={reduce ? undefined : { y: drawingY }} aria-hidden="true">
        <div className={`hero-court-wrap w-full max-w-[1680px]${reduce ? '' : ' hero-court-float'}`}>
          <Plate kind="court" className="hero-court-plate" delayMs={reduce ? 0 : 900} />
          <div className="hero-court-fade absolute inset-x-0 bottom-0 h-24" />
        </div>
      </motion.div>

      {/* 4. Content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col pt-[5.5rem]">
        <motion.div className="flex flex-1 items-start justify-center px-6 pb-28 pt-16 md:pt-24" style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}>
          <div className="flex max-w-4xl flex-col items-center text-center 2xl:max-w-6xl">
            {eyebrow && (
              <motion.p variants={navVariants} initial={initial} animate="visible" className="mx-auto mb-10 flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-medium tracking-[0.02em] text-ivory/95 shadow-sm backdrop-blur-sm 2xl:text-base">
                {eyebrow}
              </motion.p>
            )}

            <motion.h1 id="home-h" variants={titleVariants} initial={initial} animate="visible" className="m-0 font-serif text-5xl font-normal tracking-tight text-white drop-shadow-[0_8px_32px_rgba(20,6,9,0.35)] md:text-7xl lg:text-[5.5rem] lg:leading-[1.06] 2xl:text-[7rem]" style={{ textWrap: 'balance' }}>
              {title}
            </motion.h1>

            <motion.p variants={subtitleVariants} initial={initial} animate="visible" className="mt-7 max-w-2xl text-base leading-relaxed font-normal text-white/88 md:text-lg" style={{ textWrap: 'pretty' }}>
              {subtitle}
            </motion.p>

            <motion.div variants={ctaVariants} initial={initial} animate="visible" className="mt-10 flex items-center justify-center gap-4">
              <A to={primaryActionTo} id="hero-action" className="flex min-h-12 items-center rounded-full border border-white/20 bg-white/12 px-8 text-sm font-medium text-white no-underline shadow-[inset_1px_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/35 active:scale-[0.97] 2xl:text-lg">
                {primaryActionText}
              </A>
              {phoneTel && (
                <a href={`tel:${phoneTel}`} aria-label={`Call ${phone ?? ''}`} className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-burgundy shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 active:scale-[0.96]">
                  <Phone className="h-5 w-5 fill-current" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
