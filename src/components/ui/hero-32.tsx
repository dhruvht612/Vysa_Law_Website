// Watermelon UI hero-32 (npx shadcn add https://registry.watermelon.sh/r/hero-32.json), with Vyas Law content.
// Kept: full-height colour field with an optional background picture, centred serif title, the staged spring entrances
// (nav, title, subtitle, actions), the glass pill button and the round white button. Changed: the in-hero nav pill is
// left out because navigation-7 is the site header; the sky colour and the remote sunflower photo became burgundy and
// the staff-chosen home picture; "Book a demo" and the play button became booking and phone links.
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { Phone } from 'lucide-react';
import React from 'react';
import { A } from '@/lib/router';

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
    primaryActionText = "Book a consultation",
    primaryActionTo = "/consultation",
    phone,
    phoneTel,
    backgroundImage,
    backgroundAlt = "",
    backgroundPosition,
}: Hero32Props) {
    const reduce = useReducedMotion();
    const initial = reduce ? false : "hidden";

    // Eyebrow: single element, drops in from top with blur (the original's nav entrance)
    const navVariants: Variants = {
        hidden: { opacity: 0, y: -24, filter: 'blur(8px)', scale: 0.97 },
        visible: {
            opacity: 1, y: 0, filter: 'blur(0px)', scale: 1,
            transition: { type: 'spring', damping: 24, stiffness: 120, duration: 0.6 },
        },
    };

    // Title: rises up with a heavier mass — slow, majestic settling
    const titleVariants: Variants = {
        hidden: { opacity: 0, y: 36, filter: 'blur(10px)' },
        visible: {
            opacity: 1, y: 0, filter: 'blur(0px)',
            transition: { type: 'spring', damping: 28, stiffness: 80, mass: 1.4, delay: 0.35 },
        },
    };

    // Subtitle: lighter, quicker
    const subtitleVariants: Variants = {
        hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
        visible: {
            opacity: 1, y: 0, filter: 'blur(0px)',
            transition: { type: 'spring', damping: 22, stiffness: 110, delay: 0.65 },
        },
    };

    // CTA group: scale up from slightly small + fade
    const ctaVariants: Variants = {
        hidden: { opacity: 0, scale: 0.92, y: 10 },
        visible: {
            opacity: 1, scale: 1, y: 0,
            transition: { type: 'spring', damping: 20, stiffness: 140, delay: 0.85 },
        },
    };

    return (
      <div className="relative -mt-[5.5rem] min-h-[100svh] w-full overflow-hidden bg-burgundy font-sans antialiased selection:bg-white/20">
        {backgroundImage && (
          <div className="pointer-events-none absolute inset-0 z-0 select-none">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src={backgroundImage}
              alt={backgroundAlt}
              style={{ objectPosition: backgroundPosition }}
            />
            <div className="absolute inset-0 bg-poche/55" />
          </div>
        )}

        <div className="relative z-10 flex min-h-[100svh] flex-col pt-[5.5rem]">
          {/* Hero Main Content — each element independently animated */}
          <div className="flex flex-1 items-start justify-center px-6 pt-20 pb-16">
            <div className="flex max-w-4xl flex-col items-center text-center 2xl:max-w-6xl">
              {eyebrow && (
                <motion.p
                  variants={navVariants}
                  initial={initial}
                  animate="visible"
                  className="mx-auto mb-10 flex w-fit items-center gap-3 rounded-full bg-white px-5 py-2 text-xs font-medium text-neutral-700 shadow-sm 2xl:text-base"
                >
                  {eyebrow}
                </motion.p>
              )}

              {/* Title: majestic slow rise */}
              <motion.h1
                id="home-h"
                variants={titleVariants}
                initial={initial}
                animate="visible"
                className="m-0 font-serif text-5xl font-normal tracking-tight text-white md:text-7xl lg:text-[5.5rem] lg:leading-[1.1] 2xl:text-[7rem]"
                style={{ textWrap: 'balance' }}
              >
                {title}
              </motion.h1>

              {/* Subtitle: lighter, quicker */}
              <motion.p
                variants={subtitleVariants}
                initial={initial}
                animate="visible"
                className="mt-6 max-w-2xl text-base leading-relaxed font-normal text-white md:text-lg"
                style={{ textWrap: 'pretty' }}
              >
                {subtitle}
              </motion.p>

              {/* CTA: scales into place */}
              <motion.div
                variants={ctaVariants}
                initial={initial}
                animate="visible"
                className="mt-8 flex items-center justify-center gap-4"
              >
                <A to={primaryActionTo} id="hero-action" className="flex min-h-12 items-center rounded-full bg-white/20 px-8 text-sm font-medium text-white no-underline shadow-[inset_2px_2px_0_-0.5px_rgba(255,255,255,0.1),inset_-2px_-2px_0_-0.5px_rgba(255,255,255,0.1)] backdrop-blur-sm transition-transform hover:bg-white/30 active:scale-[0.96] 2xl:text-lg">
                  {primaryActionText}
                </A>
                {phoneTel && (
                  <a href={`tel:${phoneTel}`} aria-label={`Call ${phone ?? ''}`} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-burgundy shadow-lg transition-transform hover:scale-105 active:scale-[0.96]">
                    <Phone className="h-5 w-5 fill-current" aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
}
