import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { servicesData, serviceStages } from '@/app/data/servicesData';
import { ArrowLeft, ArrowUpRight, CheckCircle } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found | Nuberu' };

  return {
    title: `${service.title} | Nuberu`,
    description: service.shortSummary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const stage = serviceStages.find((s) => s.id === service.stage);
  const pairs = service.pairsWith
    .map((code) => servicesData.find((s) => s.code === code))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 bg-[#F4EFE6]">
        {/* Breadcrumb & Navigation */}
        <section className="py-6 border-b border-[#171614]/10 bg-white/40">
          <div className="container-custom">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#171614]/60 hover:text-[#B84A2B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Services Portfolio
            </Link>
          </div>
        </section>

        {/* Hero */}
        <section className="py-20 border-b border-[#171614]/10">
          <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#B84A2B] block mb-4">
                {service.code} · {stage?.name} · {service.engagement}
              </span>
              <h1 className="text-[clamp(3rem,6vw,5.5rem)] font-extrabold text-[#171614] tracking-[-0.04em] leading-[0.96] mb-6">
                {service.title}
              </h1>
              <p className="text-xl sm:text-2xl text-[#171614]/75 leading-relaxed mb-8">
                {service.shortSummary}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.platforms.map((plat) => (
                  <span key={plat} className="text-xs font-mono px-3 py-1 rounded-full bg-[#171614]/[0.06] text-[#171614]/80">
                    {plat}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[#171614]/10">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* Detailed Architecture Scope */}
        <section className="py-20 border-b border-[#171614]/10">
          <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl font-extrabold text-[#171614] tracking-tight">Practice Overview</h2>
              <p className="text-base text-[#171614]/70 leading-relaxed">{service.fullDescription}</p>

              <div className="p-6 rounded-2xl bg-white border border-[#171614]/10 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#B84A2B] font-bold block">Outcome</span>
                <p className="text-sm text-[#171614]/80 leading-relaxed m-0">{service.outcome}</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#171614]/10 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#1E5A63] font-bold block">Engagement Delivery Model</span>
                <p className="text-xs text-[#171614]/65 leading-relaxed m-0">
                  Every engagement follows three steps: Assess, Build and Run. You can begin at any step, and each step closes against agreed measures before the next begins.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#171614]/10 shadow-[0_20px_50px_-20px_rgba(23,22,20,0.06)]">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#B84A2B] font-bold mb-6">Is this for you?</h3>
              <ul className="space-y-4 mb-10 list-none p-0">
                {service.fitFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#171614]/85 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B84A2B] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-sm font-mono uppercase tracking-wider text-[#B84A2B] font-bold mb-6">What&apos;s Included</h3>
              <ul className="space-y-4 mb-10 list-none p-0">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-[#171614]/85 leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-[#B84A2B] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-sm font-mono uppercase tracking-wider text-[#1E5A63] font-bold mb-4">What You Get</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-[#171614]/80">
                {service.deliverables.map((del) => (
                  <div key={del} className="p-3 rounded-xl bg-[#F4EFE6]/60 border border-[#171614]/5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E5A63]" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pairs well with */}
        {pairs.length > 0 && (
          <section className="py-16 border-b border-[#171614]/10">
            <div className="container-custom">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#1E5A63] block mb-6">Pairs well with</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {pairs.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/services/${p.slug}`}
                    className="group p-6 rounded-2xl bg-white border border-[#171614]/10 hover:border-[#B84A2B] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#B84A2B] block mb-2">{p.code}</span>
                    <span className="text-lg font-bold text-[#171614] group-hover:text-[#B84A2B] transition-colors flex items-center gap-2">
                      {p.title}
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-20 bg-[#171614] text-[#F4EFE6] text-center">
          <div className="container-custom max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Start with an assessment
            </h2>
            <p className="text-base text-[#F4EFE6]/70 mb-8">
              Tell us your priority. We will map your environment, show the options and agree a practical first step for {service.title}, without any commitment to a platform.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#F4EFE6] bg-[#B84A2B] hover:bg-[#9E3E23] px-8 py-4 rounded-full transition-all"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
