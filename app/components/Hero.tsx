'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Track scroll through the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // On scroll, translate the portrait downwards so it sinks under the capabilities belt
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const y = shouldReduceMotion ? 0 : rawY;

  // Interactive pointer parallax for the portrait layer (does not move the static "nuberu" wordmark)
  const pointerX = useMotionValue(0);
  const pointerTilt = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 140, damping: 20 });
  const springTilt = useSpring(pointerTilt, { stiffness: 140, damping: 20 });

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerX.set(nx * 14);
    pointerTilt.set(nx * 1.4);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerTilt.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="min-h-[100dvh] pt-[78px] sm:pt-[96px] lg:pt-[112px] bg-[#F4EFE6] relative flex flex-col justify-between overflow-hidden"
      id="hero"
      aria-label="Hero — Infrastructure Enables Transformation"
    >
      <div className="container-custom pt-2 sm:pt-5 pb-0 flex flex-col lg:grid lg:grid-cols-[0.92fr_1.18fr] gap-3 sm:gap-5 lg:gap-8 lg:items-end flex-1">
        {/* Top / Left Column: Headline, Description & Compact CTAs */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:justify-between lg:self-stretch lg:h-full pt-1 sm:pt-2 lg:pt-3 relative z-20">
          {/* Headline Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-[clamp(2.35rem,9.8vw,3.65rem)] lg:text-[clamp(2.1rem,3.85vw,3.85rem)] font-extrabold lg:font-semibold leading-[0.92] lg:leading-[1.02] tracking-[-0.038em] lg:tracking-[-0.035em] text-[#171614] m-0">
              Here Infrastructure
              <span className="text-[#B84A2B] text-[clamp(1.72rem,7.25vw,2.75rem)] lg:text-[clamp(1.55rem,3vw,2.9rem)] font-bold lg:font-semibold block -mt-0.5 lg:mt-0 tracking-[-0.028em] lg:tracking-[-0.025em] leading-[0.96] lg:leading-[1.04]">
                Enables Transformation.
              </span>
            </h1>
          </motion.div>

          {/* Description & Compact CTAs Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 sm:mt-4 lg:mt-auto pb-1 sm:pb-4 lg:pb-10 flex flex-col items-center lg:items-start"
          >
            <p className="text-[0.88rem] sm:text-[1rem] lg:text-[1.06rem] leading-[1.48] sm:leading-[1.58] text-[#555047] max-w-[340px] sm:max-w-[460px] mb-3.5 sm:mb-5">
              Nuberu connects infrastructure, cloud and modern technologies to create simpler,
              scalable and resilient technology environments.
            </p>

            <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                id="hero-cta-primary"
                className="group/btn inline-flex items-center justify-center gap-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-[#F4EFE6] bg-[#171614] hover:bg-[#B84A2B] px-4 py-2 sm:px-5.5 sm:py-2.5 rounded-full tracking-[-0.01em] border border-[#171614] hover:border-[#B84A2B] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 hover:shadow-[0_6px_18px_rgba(184,74,43,0.22)] whitespace-nowrap"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>
              <Link
                href="#capabilities"
                id="hero-cta-secondary"
                className="inline-flex items-center justify-center text-[12.5px] sm:text-[13.5px] font-medium text-[#171614] bg-transparent hover:bg-[#171614]/5 px-4 py-2 sm:px-5.5 sm:py-2.5 rounded-full tracking-[-0.01em] border border-[#171614]/75 hover:border-[#171614] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                See capabilities
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom / Right Column: Isolated Portrait PNG with Bulky Terracotta Text Behind */}
        <div className="flex-1 flex justify-center items-end self-stretch lg:self-end w-full relative z-10 mt-1 sm:mt-2 lg:mt-0">
          <div className="relative w-full max-w-[460px] sm:max-w-[680px] lg:max-w-[800px] xl:max-w-[880px] 2xl:max-w-[960px] flex items-end justify-center -mb-3 sm:-mb-6 lg:-mb-9 xl:-mb-11 origin-bottom group">
            {/* Bulky Terracotta "nuberu" Text behind the Portrait (Static on scroll) */}
            <span
              aria-hidden="true"
              className="absolute top-[33%] sm:top-[35%] lg:top-[36%] left-1/2 lg:left-[26%] -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none z-0 whitespace-nowrap"
            >
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(5.25rem,30.5vw,13.5rem)] lg:text-[clamp(9rem,27vw,25rem)] font-black tracking-[-0.06em] leading-none text-[#B84A2B]"
              >
                nuberu
              </motion.span>
            </span>

            {/* Portrait PNG: translates downward on scroll & responds subtly to pointer */}
            <motion.div
              style={{ y }}
              className="relative z-10 w-full flex items-end justify-center will-change-transform"
            >
              <motion.div
                style={{
                  x: shouldReduceMotion ? 0 : springX,
                  rotate: shouldReduceMotion ? 0 : springTilt,
                }}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-full flex items-end justify-center will-change-transform"
              >
                <div className="w-[116%] sm:w-full -translate-x-[5%] sm:-translate-x-3 lg:-translate-x-6 xl:-translate-x-8 scale-[1.06] sm:scale-[1.08] lg:scale-[1.12] origin-bottom flex items-end justify-center">
                  <Image
                    src="/assets/a_clean_high_resolution_isolated_png_style_portra.png"
                    alt="Futuristic Portrait in Amber Light"
                    width={920}
                    height={840}
                    priority
                    className="w-full max-w-none sm:max-w-full h-auto object-contain object-bottom select-none drop-shadow-[0_28px_60px_rgba(23,22,20,0.16)] block align-bottom transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Full-Width Bar */}
      <div className="w-full bg-[#171614] py-3 sm:py-4.5 mt-auto overflow-x-auto no-scrollbar relative z-20" role="navigation" aria-label="Capability areas">
        <div className="container-custom flex justify-between items-center gap-5 sm:gap-6 min-w-max md:min-w-0">
          <Link
            href="#capabilities"
            className="text-[11.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]/85 hover:text-white transition-all hover:-translate-y-0.5 active:scale-95"
          >
            INFRASTRUCTURE
          </Link>
          <Link
            href="#capabilities"
            className="text-[11.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#B84A2B] hover:text-[#d15634] transition-all hover:-translate-y-0.5 active:scale-95"
          >
            CLOUD
          </Link>
          <Link
            href="#capabilities"
            className="text-[11.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]/85 hover:text-white transition-all hover:-translate-y-0.5 active:scale-95"
          >
            CONTAINERS
          </Link>
          <Link
            href="#capabilities"
            className="text-[11.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#B84A2B] hover:text-[#d15634] transition-all hover:-translate-y-0.5 active:scale-95"
          >
            AUTOMATION
          </Link>
          <Link
            href="#capabilities"
            className="text-[11.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]/85 hover:text-white transition-all hover:-translate-y-0.5 active:scale-95"
          >
            TRANSFORMATION
          </Link>
        </div>
      </div>
    </section>
  );
}
