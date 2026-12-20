'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle, ChevronDown } from 'lucide-react';
import { DeploymentModels } from './ServiceElements';
import type { Industry, ServiceItem, ServiceStage } from '@/app/data/servicesData';

interface Props {
  stages: ServiceStage[];
  services: ServiceItem[];
  industries: Industry[];
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68635B] mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-none border border-[#171614]/20 bg-white px-5 py-4 pr-12 text-base font-semibold text-[#171614] focus:border-[#B84A2B] focus:outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B84A2B]" />
      </div>
    </div>
  );
}

export default function ServicesExplorer({ stages, services, industries }: Props) {
  const [stageId, setStageId] = useState(stages[0]?.id ?? '');
  const [industrySlug, setIndustrySlug] = useState(industries[0]?.slug ?? '');

  // Category chosen from the navbar menu: on mount via ?category=, or live via a custom event
  useEffect(() => {
    const pick = (id: string | null) => {
      if (!id || !stages.some((st) => st.id === id)) return;
      setStageId(id);
      document.getElementById('services-by-category')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    pick(new URLSearchParams(window.location.search).get('category'));
    const onPick = (e: Event) => pick((e as CustomEvent<string>).detail);
    window.addEventListener('services-category', onPick);
    return () => window.removeEventListener('services-category', onPick);
  }, [stages]);

  const stage = stages.find((s) => s.id === stageId) ?? stages[0];
  const stageServices = services.filter((s) => s.stage === stage.id);
  const firstCode = stageServices[0]?.code;
  const lastCode = stageServices[stageServices.length - 1]?.code;
  const isAi = stage.id === 'sovereign-ai';

  const industry = industries.find((i) => i.slug === industrySlug) ?? industries[0];
  const relevant = industry.services
    .map((code) => services.find((s) => s.code === code))
    .filter((s): s is ServiceItem => Boolean(s));

  return (
    <>
      {/* Services by category */}
      <section id="services-by-category" className="scroll-mt-28 border-b border-[#171614]/10 py-20">
        <div className="container-custom">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#1E5A63]">
                Services by category
              </span>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#171614] sm:text-5xl">
                Choose a stage.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <SelectField
                id="service-category"
                label="Category"
                value={stage.id}
                onChange={setStageId}
                options={stages.map((s) => ({
                  value: s.id,
                  label: `${s.name} · ${s.tag}`,
                }))}
              />
            </div>
            <p className="text-base leading-relaxed text-[#171614]/70 lg:col-span-3">
              {stage.description}
              <span className="mt-3 block font-mono text-xs text-[#171614]/45">
                {stageServices.length} {stageServices.length === 1 ? 'service' : 'services'}
                {firstCode && lastCode ? ` · ${firstCode} – ${lastCode}` : ''}
              </span>
            </p>
          </div>

          {isAi && (
            <>
              <div className="relative mb-10 aspect-[21/9] w-full overflow-hidden border border-[#171614]/10">
                <Image
                  src="/images/catalogue/sovereign-ai-cover.jpg"
                  alt="Sovereign AI infrastructure"
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/80 via-[#171614]/40 to-transparent" />
                <p className="absolute bottom-8 left-8 right-8 m-0 text-lg font-semibold leading-snug text-[#F4EFE6] sm:right-auto sm:max-w-md sm:text-xl">
                  AI on infrastructure you control: on-premises, hybrid or air gapped.
                </p>
              </div>
              <DeploymentModels />
            </>
          )}

          <div className="space-y-10">
            {stageServices.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="grid grid-cols-1 items-start gap-10 border border-[#171614]/10 bg-white p-8 shadow-[0_20px_50px_-20px_rgba(23,22,20,0.06)] sm:p-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden border border-[#171614]/10">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>
                  <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-wider text-[#B84A2B]">
                    {service.code} · {service.engagement}
                  </span>
                  <h3 className="mb-4 text-3xl font-extrabold leading-snug tracking-tight text-[#171614] sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-[#171614]/70">{service.fullDescription}</p>

                  <div className="mb-8">
                    <span className="mb-2 block font-mono text-xs uppercase text-[#171614]/40">Key Platforms & Tooling</span>
                    <div className="flex flex-wrap gap-2">
                      {service.platforms.map((plat) => (
                        <span key={plat} className="bg-[#171614]/[0.05] px-3 py-1 font-mono text-xs text-[#171614]/75">
                          {plat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-[#171614] px-6 py-3 text-sm font-semibold text-[#F4EFE6] transition-all hover:bg-[#B84A2B]"
                  >
                    Dedicated Practice Scope
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="bg-[#F4EFE6]/50 p-6 sm:p-8 lg:col-span-7 border border-[#171614]/[0.06]">
                  <h4 className="mb-4 mt-0 font-mono text-xs font-bold uppercase tracking-wider text-[#B84A2B]">Is this for you?</h4>
                  <ul className="mb-8 list-none space-y-3 p-0">
                    {service.fitFor.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#171614]/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B84A2B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mb-4 mt-0 font-mono text-xs font-bold uppercase tracking-wider text-[#1E5A63]">What&apos;s included</h4>
                  <ul className="mb-8 list-none space-y-3 p-0">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3 text-sm leading-relaxed text-[#171614]/80">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B84A2B]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mb-3 mt-0 font-mono text-xs font-bold uppercase tracking-wider text-[#1E5A63]">What you get</h4>
                  <div className="mb-8 grid grid-cols-1 gap-2 text-xs font-medium text-[#171614]/70 sm:grid-cols-2">
                    {service.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-[#1E5A63]" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#171614]/10 pt-6">
                    <p className="mb-4 mt-0 text-sm leading-relaxed text-[#171614]/80">
                      <span className="font-semibold text-[#171614]">Outcome.</span> {service.outcome}
                    </p>
                    {service.pairsWith.length > 0 && (
                      <p className="m-0 font-mono text-xs text-[#171614]/55">
                        Pairs well with{' '}
                        {service.pairsWith.map((code, i) => {
                          const target = services.find((s) => s.code === code);
                          if (!target) return null;
                          return (
                            <span key={code}>
                              {i > 0 && ' · '}
                              <Link href={`/services/${target.slug}`} className="underline underline-offset-2 hover:text-[#B84A2B]">
                                {target.code}
                              </Link>
                            </span>
                          );
                        })}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="scroll-mt-28 border-b border-[#171614]/10 py-20">
        <div className="container-custom">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#1E5A63]">Industries</span>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#171614] sm:text-5xl">
                Built for your sector.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <SelectField
                id="industry"
                label="Industry"
                value={industry.slug}
                onChange={setIndustrySlug}
                options={industries.map((i) => ({ value: i.slug, label: i.name }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 border border-[#171614]/10 bg-white p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="mb-4 mt-0 text-3xl font-extrabold tracking-tight text-[#171614]">{industry.name}</h3>
              <p className="m-0 text-base leading-relaxed text-[#171614]/70">{industry.summary}</p>
            </div>
            <div className="lg:col-span-7">
              <h4 className="mb-5 mt-0 font-mono text-xs font-bold uppercase tracking-wider text-[#B84A2B]">Typical challenges</h4>
              <ul className="mb-10 list-none space-y-4 p-0">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm leading-relaxed text-[#171614]/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B84A2B]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mb-5 mt-0 font-mono text-xs font-bold uppercase tracking-wider text-[#1E5A63]">Relevant services</h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relevant.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-3 border border-[#171614]/10 bg-[#F4EFE6]/50 p-4 transition-colors hover:border-[#B84A2B]"
                  >
                    <span>
                      <span className="block font-mono text-[11px] text-[#B84A2B]">{s.code}</span>
                      <span className="text-sm font-semibold text-[#171614]">{s.title}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#171614]/40 transition-colors group-hover:text-[#B84A2B]" />
                  </Link>
                ))}
              </div>
              <p className="mb-0 mt-8 font-mono text-[11px] text-[#171614]/40">
                Industry notes are indicative. Final scope is agreed in the assessment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
