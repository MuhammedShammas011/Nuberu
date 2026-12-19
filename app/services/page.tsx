import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LifecycleWheel, DeploymentModels, EngagementSteps, WhyNuberu } from '../components/ServiceElements';
import { servicesData, serviceStages } from '../data/servicesData';
import { ArrowUpRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise Services Portfolio | Nuberu',
  description:
    'Sixteen Nuberu services across consult, design, deploy, manage, recover and sovereign AI: one connected system, with one accountable partner.',
};

export default function ServicesPage() {
  const orderedStages = [
    ...serviceStages.filter((s) => s.id === 'sovereign-ai'),
    ...serviceStages.filter((s) => s.id !== 'sovereign-ai'),
  ];

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 bg-[#F4EFE6]">
        {/* Hero */}
        <section className="py-20 border-b border-[#171614]/10">
          <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B84A2B] block mb-4">
                Service Catalogue 2027 · {servicesData.length} Services
              </span>
              <h1 className="text-[clamp(3rem,6vw,5.5rem)] font-extrabold text-[#171614] tracking-[-0.04em] leading-[0.96] max-w-3xl mb-6">
                Every service. One connected system.
              </h1>
              <p className="text-xl sm:text-2xl text-[#171614]/75 max-w-2xl leading-relaxed">
                Services grouped by where you are in the technology lifecycle, from infrastructure and multi-cloud to containers, automation, security, recovery and sovereign AI. Start with the stage that matches your priority, or begin with an assessment.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <LifecycleWheel />
            </div>
          </div>
        </section>

        {/* Stages and service cards */}
        {orderedStages.map((stage) => {
          const services = servicesData.filter((s) => s.stage === stage.id);
          const first = services[0]?.code;
          const last = services[services.length - 1]?.code;
          const isAi = stage.id === 'sovereign-ai';

          return (
            <section key={stage.id} id={`stage-${stage.id}`} className="py-20 scroll-mt-28 border-b border-[#171614]/10">
              <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
                  <div className="lg:col-span-7">
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#1E5A63] block mb-3">
                      {first} – {last} · {stage.tag}
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-[#171614] tracking-tight leading-tight">
                      {stage.name}
                    </h2>
                  </div>
                  <p className="lg:col-span-5 text-base text-[#171614]/70 leading-relaxed">{stage.description}</p>
                </div>

                {isAi && (
                  <>
                    <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden border border-[#171614]/10 mb-10">
                      <Image
                        src="/images/catalogue/sovereign-ai-cover.jpg"
                        alt="Sovereign AI infrastructure"
                        fill
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/80 via-[#171614]/40 to-transparent" />
                      <p className="absolute left-8 bottom-8 right-8 sm:right-auto sm:max-w-md text-[#F4EFE6] text-lg sm:text-xl font-semibold leading-snug m-0">
                        AI on infrastructure you control: on-premises, hybrid or air gapped.
                      </p>
                    </div>
                    <DeploymentModels />
                  </>
                )}

                <div className="space-y-12">
                  {services.map((service) => (
                    <article
                      key={service.slug}
                      id={service.slug}
                      className="p-8 sm:p-12 rounded-3xl bg-white border border-[#171614]/10 shadow-[0_20px_50px_-20px_rgba(23,22,20,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-28"
                    >
                      <div className="lg:col-span-5">
                        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#171614]/10 mb-6">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 480px"
                            className="object-cover"
                          />
                        </div>
                        <span className="text-xs font-mono font-semibold text-[#B84A2B] tracking-wider uppercase block mb-3">
                          {service.code} · {service.engagement}
                        </span>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-[#171614] tracking-tight leading-snug mb-4">
                          {service.title}
                        </h3>
                        <p className="text-base text-[#171614]/70 leading-relaxed mb-6">{service.fullDescription}</p>

                        <div className="mb-8">
                          <span className="text-xs font-mono text-[#171614]/40 uppercase block mb-2">Key Platforms & Tooling</span>
                          <div className="flex flex-wrap gap-2">
                            {service.platforms.map((plat) => (
                              <span key={plat} className="text-xs font-mono px-3 py-1 rounded-full bg-[#171614]/[0.05] text-[#171614]/75">
                                {plat}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4EFE6] bg-[#171614] hover:bg-[#B84A2B] px-6 py-3 rounded-full transition-all"
                        >
                          Dedicated Practice Scope
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <div className="lg:col-span-7 bg-[#F4EFE6]/50 p-6 sm:p-8 rounded-2xl border border-[#171614]/[0.06]">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#B84A2B] font-bold mb-4 m-0">Is this for you?</h4>
                        <ul className="space-y-3 mb-8 list-none p-0">
                          {service.fitFor.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm text-[#171614]/80 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#B84A2B] shrink-0 mt-2" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#1E5A63] font-bold mb-4 m-0">What&apos;s included</h4>
                        <ul className="space-y-3 mb-8 list-none p-0">
                          {service.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-3 text-sm text-[#171614]/80 leading-relaxed">
                              <CheckCircle className="w-4 h-4 text-[#B84A2B] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>

                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#1E5A63] font-bold mb-3 m-0">What you get</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-[#171614]/70 mb-8">
                          {service.deliverables.map((del) => (
                            <div key={del} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#1E5A63]" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-6 border-t border-[#171614]/10">
                          <p className="text-sm text-[#171614]/80 leading-relaxed mb-4 m-0">
                            <span className="font-semibold text-[#171614]">Outcome.</span> {service.outcome}
                          </p>
                          {service.pairsWith.length > 0 && (
                            <p className="text-xs font-mono text-[#171614]/55 m-0">
                              Pairs well with{' '}
                              {service.pairsWith.map((code, i) => {
                                const target = servicesData.find((s) => s.code === code);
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
          );
        })}

        {/* How to engage and why Nuberu */}
        <section className="py-20 bg-[#171614] text-[#F4EFE6] border-t border-white/10">
          <div className="container-custom">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B84A2B] block mb-3">How to engage</span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white mb-6 tracking-tight leading-snug">
              Start small. Scale with confidence.
            </h2>
            <p className="text-base text-[#F4EFE6]/70 max-w-2xl leading-relaxed mb-12">
              Every engagement follows the same three steps. You can begin at any step, but most clients start with an assessment so every next decision is based on evidence.
            </p>
            <EngagementSteps />

            <div className="mt-24">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B84A2B] block mb-3">Why Nuberu</span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white mb-12 tracking-tight leading-snug">
                Connected thinking. Practical engineering.
              </h2>
              <WhyNuberu />
              <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4EFE6]/45 m-0">
                Frameworks we align with: ISO 27001 · APRA · Essential Eight
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
