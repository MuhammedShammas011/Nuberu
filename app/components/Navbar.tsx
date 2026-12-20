'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { serviceStages, servicesData } from '@/app/data/servicesData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const pathname = usePathname();

  // Services menu: open on hover or focus; close after a short grace period so the pointer can cross the gap
  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [servicesOpen]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Sovereign AI leads the menu, matching the services page
  const menuStages = [
    ...serviceStages.filter((st) => st.id === 'sovereign-ai'),
    ...serviceStages.filter((st) => st.id !== 'sovereign-ai'),
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' },
  ];

  return (
    <>
      {/* Floating Capsule Header Container */}
      <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center justify-between md:justify-start gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-full bg-white/95 backdrop-blur-md border transition-all duration-300 ${
            isScrolled
              ? 'shadow-[0_14px_36px_rgba(23,22,20,0.14)] border-[#171614]/15'
              : 'border-[#171614]/10 shadow-[0_8px_28px_-4px_rgba(23,22,20,0.08),0_2px_4px_rgba(23,22,20,0.04)]'
          }`}
        >
          {/* Left Circular Mark Badge */}
          <Link
            href="/"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#B84A2B] hover:bg-[#9E3E23] flex items-center justify-center shrink-0 transition-all duration-200 hover:scale-105 shadow-[0_2px_10px_rgba(184,74,43,0.32)]"
            aria-label="Nuberu Home"
          >
            <Image
              src="/images/nuberu_mark_white.svg"
              alt="NUBERU"
              width={24}
              height={20}
              priority
              className="w-5 sm:w-5.5 h-auto block"
            />
          </Link>

          {/* Desktop Navigation Links & Divider — Always visible across all sections */}
          <div className="hidden md:flex items-center whitespace-nowrap">
            <nav className="flex items-center gap-1 sm:gap-1.5 px-1.5 lg:px-2.5" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/services' ? pathname.startsWith('/services') : pathname === link.href;
                const linkClass = `px-3.5 sm:px-4 py-2 rounded-full text-[14px] sm:text-[14.5px] font-medium tracking-[-0.01em] transition-colors relative ${
                  isActive
                    ? 'text-[#B84A2B] bg-[#171614]/[0.05]'
                    : 'text-[#171614] hover:text-[#B84A2B] hover:bg-[#171614]/[0.035]'
                }`;

                if (link.href === '/services') {
                  return (
                    <div
                      key={link.label}
                      onMouseEnter={openServices}
                      onMouseLeave={scheduleCloseServices}
                      onFocus={openServices}
                      onBlur={scheduleCloseServices}
                    >
                      <Link
                        href={link.href}
                        className={linkClass}
                        aria-haspopup="true"
                        aria-expanded={servicesOpen}
                      >
                        {link.label}
                      </Link>
                    </div>
                  );
                }

                return (
                  <Link key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Thin Vertical Divider */}
            <div className="h-5 sm:h-5.5 w-[1px] bg-[#171614]/15 mx-1.5 shrink-0" aria-hidden="true" />
          </div>

          {/* Desktop CTA Pill Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[14px] sm:text-[14.5px] font-semibold text-[#F4EFE6] bg-[#B84A2B] hover:bg-[#9E3E23] px-5 sm:px-6 py-2.5 rounded-full tracking-[-0.01em] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(184,74,43,0.28)] shrink-0 whitespace-nowrap"
            >
              <span>Talk to Us</span>
              <ChevronRight className="w-4 h-4 stroke-[2.2]" />
            </Link>
          </div>

          {/* Mobile Right Controls: Compact CTA + Hamburger */}
          <div className="flex md:hidden items-center gap-2 pl-1.5">
            <Link
              href="/contact"
              className="text-xs sm:text-[13px] font-semibold text-[#F4EFE6] bg-[#B84A2B] px-4 py-2 rounded-full shrink-0"
            >
              Talk to Us
            </Link>

            <button
              type="button"
              className="flex flex-col justify-center items-center w-9 h-9 gap-1 rounded-full hover:bg-[#171614]/5 transition-colors shrink-0"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span
                className={`block w-4.5 h-[1.5px] bg-[#171614] transition-transform duration-300 ${
                  mobileOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4.5 h-[1.5px] bg-[#171614] transition-opacity duration-300 ${
                  mobileOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-4.5 h-[1.5px] bg-[#171614] transition-transform duration-300 ${
                  mobileOpen ? '-translate-y-[6px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Services menu: pops down from the Services link */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            key="services-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
            className="fixed left-1/2 top-[92px] sm:top-[104px] z-50 hidden w-[min(880px,calc(100vw-2rem))] -translate-x-1/2 border border-[#171614]/10 bg-white/98 p-8 shadow-[0_30px_60px_-20px_rgba(23,22,20,0.25)] backdrop-blur-xl md:block"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B84A2B]">
                Services by category
              </span>
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171614] hover:text-[#B84A2B]"
              >
                View all services
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-x-8 gap-y-7">
              {menuStages.map((stage) => {
                const items = servicesData.filter((sv) => sv.stage === stage.id);
                return (
                  <div key={stage.id}>
                    <Link
                      href={`/services?category=${stage.id}`}
                      onClick={() => {
                        setServicesOpen(false);
                        window.dispatchEvent(new CustomEvent('services-category', { detail: stage.id }));
                      }}
                      className="group mb-3 block"
                    >
                      <span className="block text-[15px] font-bold text-[#171614] group-hover:text-[#B84A2B]">{stage.name}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#171614]/45">
                        {stage.tag}
                      </span>
                    </Link>
                    <ul className="m-0 list-none space-y-1 p-0">
                      {items.map((sv) => (
                        <li key={sv.slug}>
                          <Link
                            href={`/services/${sv.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-baseline gap-2 py-1 text-[13px] text-[#171614]/75 transition-colors hover:text-[#B84A2B]"
                          >
                            <span className="font-mono text-[10px] text-[#B84A2B]/80">{sv.code}</span>
                            <span>{sv.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Floating Card */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-x-4 top-20 max-w-sm mx-auto bg-white/95 backdrop-blur-xl border border-[#171614]/10 rounded-3xl p-6 shadow-2xl z-50 flex flex-col items-center md:hidden"
            >
              <ul className="flex flex-col items-center gap-4 text-center w-full">
                {navLinks.map((link) => (
                  <li key={link.label} className="w-full">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-base font-medium text-[#171614] hover:text-[#B84A2B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2 w-full">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-[#F4EFE6] bg-[#B84A2B] py-3 px-6 rounded-full shadow-md"
                  >
                    <span>Talk to Us</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
