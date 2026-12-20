import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServicesExplorer from '../components/ServicesExplorer';
import { EngagementSteps, WhyNuberu } from '../components/ServiceElements';
import { industries, servicesData, serviceStages } from '../data/servicesData';

export const metadata: Metadata = {
  title: 'Enterprise Services Portfolio | Nuberu',
  description:
    'Sixteen Nuberu services across consult, design, deploy, manage, recover and sovereign AI, organised by category and by industry.',
};

export default function ServicesPage() {
  // Sovereign AI leads the category list
  const orderedStages = [
    ...serviceStages.filter((s) => s.id === 'sovereign-ai'),
    ...serviceStages.filter((s) => s.id !== 'sovereign-ai'),
  ];

  return (
    <>
      <Navbar />
      <main className="bg-[#F4EFE6] pb-20 pt-28">
        {/* Hero */}
        <section className="border-b border-[#171614]/10 py-20">
          <div className="container-custom">
            <span className="mb-4 block font-mono text-xs font-semibold uppercase tracking-widest text-[#B84A2B]">
              Service Catalogue 2027 · {servicesData.length} Services
            </span>
            <h1 className="mb-6 max-w-4xl text-[clamp(3rem,6vw,5.5rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[#171614]">
              Every service. One connected system.
            </h1>
            <p className="max-w-2xl text-xl leading-relaxed text-[#171614]/75 sm:text-2xl">
              Pick a category to see its services, or pick an industry to see what we deliver for it. Start with the stage that matches your priority, or begin with an assessment.
            </p>
          </div>
        </section>

        <ServicesExplorer stages={orderedStages} services={servicesData} industries={industries} />

        {/* How to engage and why Nuberu */}
        <section className="border-t border-white/10 bg-[#171614] py-20 text-[#F4EFE6]">
          <div className="container-custom">
            <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#B84A2B]">How to engage</span>
            <h2 className="mb-6 text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Start small. Scale with confidence.
            </h2>
            <p className="mb-12 max-w-2xl text-base leading-relaxed text-[#F4EFE6]/70">
              Every engagement follows the same three steps. You can begin at any step, but most clients start with an assessment so every next decision is based on evidence.
            </p>
            <EngagementSteps />

            <div className="mt-24">
              <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#B84A2B]">Why Nuberu</span>
              <h2 className="mb-12 text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Connected thinking. Practical engineering.
              </h2>
              <WhyNuberu />
              <p className="mb-0 mt-12 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4EFE6]/45">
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
