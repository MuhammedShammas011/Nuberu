import { Server, Network, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { serviceStages, deploymentModels } from '@/app/data/servicesData';

const deploymentIcons = [Server, Network, ShieldCheck];

/** Five lifecycle stages around a ring, with Sovereign AI at the centre. Each stage links to its section. */
export function LifecycleWheel() {
  const cx = 220;
  const cy = 220;
  const radius = 150;
  const stages = serviceStages.filter((s) => s.id !== 'sovereign-ai');

  return (
    <svg viewBox="0 0 440 440" className="w-full max-w-[460px] h-auto" role="img" aria-label="Five lifecycle stages around Sovereign AI">
      <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#171614" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx={cx} cy={cy} r={78} fill="#171614" />
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#F4EFE6" fontSize="11" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
        SOVEREIGN
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#F4EFE6" fontSize="11" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
        AI
      </text>
      <text x={cx} y={cy + 30} textAnchor="middle" fill="#F4EFE6" fillOpacity="0.6" fontSize="8.5" fontFamily="ui-monospace, monospace" letterSpacing="1">
        ONE SYSTEM
      </text>

      {stages.map((stage, i) => {
        const angle = (-90 + i * 72) * (Math.PI / 180);
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        const accent = i % 2 === 0 ? '#B84A2B' : '#1E5A63';
        return (
          <a key={stage.id} href={`#stage-${stage.id}`}>
            <g className="cursor-pointer">
              <circle cx={x} cy={y} r={40} fill="#FFFFFF" stroke={accent} strokeWidth="2" />
              <text x={x} y={y - 4} textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="ui-monospace, monospace" letterSpacing="1">
                {String(i + 1).padStart(2, '0')}
              </text>
              <text x={x} y={y + 13} textAnchor="middle" fill="#171614" fontSize="13" fontWeight="700">
                {stage.name}
              </text>
            </g>
          </a>
        );
      })}
    </svg>
  );
}

/** The three deployment models shown above the Sovereign AI services. */
export function DeploymentModels() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
      {deploymentModels.map((model, i) => {
        const Icon = deploymentIcons[i];
        return (
          <div key={model.name} className="p-6 rounded-2xl bg-white border border-[#171614]/10">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full bg-[#171614] text-[#F4EFE6] flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </span>
              <div>
                <p className="text-base font-bold text-[#171614] leading-none m-0">{model.name}</p>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B84A2B] mt-1.5 m-0">{model.detail}</p>
              </div>
            </div>
            <p className="text-sm text-[#171614]/70 leading-relaxed m-0">{model.description}</p>
          </div>
        );
      })}
    </div>
  );
}

const engagementSteps = [
  {
    step: '01',
    name: 'Assess',
    description: 'Fixed scope review of your environment and priorities.',
    receive: 'Findings, options and a roadmap',
  },
  {
    step: '02',
    name: 'Build',
    description: 'Project delivery of the agreed design, migration or platform.',
    receive: 'Validated, documented implementation',
  },
  {
    step: '03',
    name: 'Run',
    description: 'Ongoing managed services with defined service levels.',
    receive: '24×7 operations and monthly reporting',
  },
];

const needs = [
  'A named sponsor and a technical point of contact',
  'Access to current documentation and environments',
  'Agreed objectives so outcomes can be measured',
];

/** Assess, Build, Run: the three steps every engagement follows. */
export function EngagementSteps() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {engagementSteps.map((s) => (
          <div key={s.step} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
            <p className="font-mono text-xs text-[#B84A2B] mb-3 m-0">{s.step}</p>
            <h4 className="text-xl font-bold text-white mb-2 m-0">{s.name}</h4>
            <p className="text-sm text-[#F4EFE6]/65 leading-relaxed mb-5">{s.description}</p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F4EFE6]/45 mb-1 m-0">You receive</p>
            <p className="text-sm text-white flex items-center gap-2 m-0">
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B84A2B] shrink-0" />
              {s.receive}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B84A2B] mb-4 m-0">What we need from you</p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 list-none p-0 m-0">
          {needs.map((n) => (
            <li key={n} className="text-sm text-[#F4EFE6]/75 leading-relaxed m-0">{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const whyPoints = [
  { title: 'True multi-cloud depth', text: 'Hands on across Red Hat, VMware, Nutanix, Sangfor, AWS, Azure and Google Cloud.' },
  { title: 'End to end capability', text: 'Consult, design, deploy, manage and recover with one accountable partner.' },
  { title: 'Automation first', text: 'Infrastructure as code, zero trust and AI driven operations as standard.' },
  { title: 'AI ready, end to end', text: 'AI strategy, sovereign platforms, agentic AI and AI operations in your own environment.' },
  { title: 'Workload led advice', text: 'Technology neutral recommendations that follow real needs.' },
  { title: 'Global delivery', text: 'Australia, India, UAE and Oman, with 24×7 engineering support.' },
];

/** The six reasons to work with Nuberu, from the 2027 catalogue. */
export function WhyNuberu() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
      {whyPoints.map((p, i) => (
        <div key={p.title} className="border-t border-white/15 pt-5">
          <p className="font-mono text-[11px] text-[#B84A2B] mb-2 m-0">{String(i + 1).padStart(2, '0')}</p>
          <h4 className="text-lg font-bold text-white mb-2 m-0">{p.title}</h4>
          <p className="text-sm text-[#F4EFE6]/65 leading-relaxed m-0">{p.text}</p>
        </div>
      ))}
    </div>
  );
}
