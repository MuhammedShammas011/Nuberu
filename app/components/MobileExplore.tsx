'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { serviceStages, servicesData } from '@/app/data/servicesData';

const cards = serviceStages.map((stage) => {
  const services = servicesData.filter((s) => s.stage === stage.id);
  return {
    stage,
    services,
    image: services[0]?.image ?? '',
    range: `${services[0]?.code ?? ''}${services.length > 1 ? ` – ${services[services.length - 1].code}` : ''}`,
  };
});

/**
 * Mobile-only, swipeable lifecycle explorer. Hidden from md (tablet, laptop, desktop) upwards.
 */
export default function MobileExplore() {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  // Track which card sits closest to the centre of the scroller
  const syncActive = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const centre = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const node = child as HTMLElement;
      const distance = Math.abs(node.offsetLeft + node.offsetWidth / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setActive(best);
  };

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    const child = el?.children[index] as HTMLElement | undefined;
    if (!el || !child) return;
    el.scrollTo({
      left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  // One gentle nudge the first time the section scrolls into view, to signal that it swipes
  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    const el = scrollerRef.current;
    if (!section || !el) return;

    let timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers = [
          window.setTimeout(() => el.scrollTo({ left: 56, behavior: 'smooth' }), 400),
          window.setTimeout(() => el.scrollTo({ left: 0, behavior: 'smooth' }), 1100),
        ];
      },
      { threshold: 0.6 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      className="md:hidden relative bg-[#F4EFE6] pt-10 pb-14 border-b border-[#171614]/10 overflow-hidden"
      aria-label="Explore services by lifecycle stage"
    >
      <div className="container-custom mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68635B] mb-3 m-0">
            Explore by stage
          </p>
          <h2 className="text-[2.1rem] font-extrabold leading-[1] tracking-[-0.04em] text-[#171614] m-0">
            Six stages.<br />One system.
          </h2>
        </div>
        <span className="font-mono text-xs text-[#171614]/50 tabular-nums">
          {String(active + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
        </span>
      </div>

      <div
        ref={scrollerRef}
        onScroll={syncActive}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] pb-4"
        style={{ scrollbarWidth: 'none' }}
      >
        {cards.map((card, i) => {
          const isOpen = openId === card.stage.id;
          return (
            <motion.article
              key={card.stage.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`snap-center shrink-0 w-[86vw] max-w-[360px] overflow-hidden rounded-3xl bg-[#171614] text-[#F4EFE6] transition-shadow duration-500 ${
                isOpen ? 'shadow-[0_24px_50px_-18px_rgba(23,22,20,0.45)]' : 'shadow-[0_12px_30px_-16px_rgba(23,22,20,0.35)]'
              }`}
            >
              <div className="relative h-44 overflow-hidden">
                {card.image && (
                  <motion.div
                    className="absolute inset-0"
                    animate={{ scale: active === i ? 1.04 : 1 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src={card.image} alt="" fill sizes="86vw" className="object-cover" />
                  </motion.div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-[#171614]/35 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                  {card.range}
                </span>
                <span className="absolute right-4 top-4 font-mono text-[11px] text-white/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E9A186] m-0">{card.stage.tag}</p>
                <h3 className="mt-2 mb-0 text-[2rem] font-extrabold leading-none tracking-[-0.03em]">{card.stage.name}</h3>
                <p className="mt-3 mb-0 text-sm leading-relaxed text-[#F4EFE6]/65">{card.stage.description}</p>

                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : card.stage.id)}
                  aria-expanded={isOpen}
                  className="mt-6 flex w-full items-center justify-between rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6] transition-colors active:bg-white/10"
                >
                  <span>{isOpen ? 'Hide services' : `${card.services.length} services`}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                    <Plus className="h-4 w-4 text-[#B84A2B]" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      key="list"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="m-0 mt-4 list-none space-y-2 overflow-hidden p-0"
                    >
                      {card.services.map((service, j) => (
                        <motion.li
                          key={service.slug}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.05 * j }}
                        >
                          <Link
                            href={`/services/${service.slug}`}
                            className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.05] px-4 py-3 text-sm text-[#F4EFE6] transition-colors active:bg-white/10"
                          >
                            <span>
                              <span className="block font-mono text-[10px] text-[#E9A186]">{service.code}</span>
                              {service.title}
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B84A2B]" />
                          </Link>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Progress dots: tap to jump to a stage */}
      <div className="mt-3 flex justify-center gap-2">
        {cards.map((card, i) => (
          <button
            key={card.stage.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${card.stage.name}`}
            className="flex h-6 items-center"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                active === i ? 'w-6 bg-[#B84A2B]' : 'w-1.5 bg-[#171614]/25'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
