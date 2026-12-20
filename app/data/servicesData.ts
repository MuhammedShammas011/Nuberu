export type ServiceStageId =
  | 'consult'
  | 'design'
  | 'deploy'
  | 'manage'
  | 'recover'
  | 'sovereign-ai';

export interface ServiceStage {
  id: ServiceStageId;
  name: string;
  tag: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  stage: ServiceStageId;
  /** Display label, kept equal to the stage name */
  category: string;
  /** Engagement model from the 2027 catalogue: Assess, Build or Run */
  engagement: string;
  image: string;
  shortSummary: string;
  fullDescription: string;
  outcome: string;
  /** "Is this for you?" challenges */
  fitFor: string[];
  platforms: string[];
  /** "What's included" */
  capabilities: string[];
  /** "What you get" */
  deliverables: string[];
  /** Catalogue codes of services that pair well with this one */
  pairsWith: string[];
}

export const serviceStages: ServiceStage[] = [
  {
    id: 'consult',
    name: 'Consult',
    tag: 'Discovery & Assessment',
    description: 'Know where you stand before you spend. Assessments and strategy grounded in your real environment.',
  },
  {
    id: 'design',
    name: 'Design',
    tag: 'Architecture & Platforms',
    description: 'Design once, run anywhere: hybrid architecture, governed landing zones and one container platform.',
  },
  {
    id: 'deploy',
    name: 'Deploy',
    tag: 'Build & Migrate',
    description: 'Engineer the foundation, move workloads with minimal disruption and automate every delivery.',
  },
  {
    id: 'manage',
    name: 'Manage',
    tag: 'Run & Secure',
    description: 'Always on, always optimised. 24×7 operations, with security and compliance run as a routine.',
  },
  {
    id: 'recover',
    name: 'Recover',
    tag: 'Resilience & Recovery',
    description: 'Resilience without boundaries. Recovery you can prove, with targets defined in every agreement.',
  },
  {
    id: 'sovereign-ai',
    name: 'Sovereign AI',
    tag: 'AI in your control',
    description: 'Six AI services, from strategy and GPU hosting to agentic AI and 24×7 operations, inside a fully controlled environment.',
  },
];

export const servicesData: ServiceItem[] = [
  // ── Consult ──────────────────────────────────────────────
  {
    slug: 'advisory-readiness-assessment',
    code: 'CO-01',
    title: 'Advisory & Readiness Assessment',
    stage: 'consult',
    category: 'Consult',
    engagement: 'Assess',
    image: '/images/catalogue/advisory-readiness-assessment.jpg',
    shortSummary: 'A fixed-scope assessment that maps your environment, options and costs before any spend, and ends in a prioritised roadmap.',
    fullDescription: 'Most clients begin here. We review your infrastructure, workloads, architecture, security posture and costs with a vendor-neutral toolkit, then give you options with risks and costs so every next decision rests on evidence.',
    outcome: 'Better informed decisions and a plan grounded in your real environment.',
    fitFor: [
      'You are planning a migration, refresh or AI project',
      'Nobody has a single, current view of the estate',
      'Leadership wants a roadmap, not a sales pitch',
    ],
    platforms: ['Vendor-neutral assessment toolkit'],
    capabilities: [
      'Infrastructure and workload assessment',
      'Cloud readiness and workload fit',
      'Architecture and dependency review',
      'Security, risk and compliance review',
      'Cost benefit and platform fit-gap analysis',
    ],
    deliverables: [
      'Current state report',
      'Options with risks and costs',
      'Prioritised roadmap with quick wins',
    ],
    pairsWith: ['CO-02', 'DE-01', 'DP-02'],
  },
  {
    slug: 'multi-cloud-strategy-finops',
    code: 'CO-02',
    title: 'Multi-Cloud Strategy & FinOps',
    stage: 'consult',
    category: 'Consult',
    engagement: 'Assess · Build',
    image: '/images/catalogue/multi-cloud-strategy-finops.jpg',
    shortSummary: 'Turn cloud spend into a managed decision, with workload placement, FinOps governance and a savings plan measured against your baseline.',
    fullDescription: 'Cloud bills keep rising when no one owns them. We set a multi-cloud strategy across AWS, Azure and Google Cloud, place each workload where it fits, and install FinOps governance, tagging and showback so spend has clear owners.',
    outcome: 'Clear ownership of spend, with savings measured against your baseline.',
    fitFor: [
      'Cloud bills keep rising without clear ownership',
      'Several clouds are used with no common strategy',
      'You need cost and governance before scaling',
    ],
    platforms: ['AWS', 'Microsoft Azure', 'Google Cloud'],
    capabilities: [
      'Multi-cloud strategy and roadmap',
      'Workload placement across AWS, Azure and GCP',
      'FinOps governance, tagging and showback',
      'AI driven cost insights and right sizing',
      'Zero trust blueprints',
    ],
    deliverables: [
      'Cloud strategy document',
      'FinOps operating model',
      'Cost baseline and savings plan',
    ],
    pairsWith: ['DE-01', 'MG-01'],
  },

  // ── Design ───────────────────────────────────────────────
  {
    slug: 'hybrid-cloud-landing-zones',
    code: 'DE-01',
    title: 'Hybrid Cloud Architecture & Landing Zones',
    stage: 'design',
    category: 'Design',
    engagement: 'Build',
    image: '/images/catalogue/hybrid-cloud-landing-zones.jpg',
    shortSummary: 'Design once and run anywhere with confidence: a hybrid reference architecture and governed landing zones for every platform.',
    fullDescription: 'We design one hybrid cloud reference architecture and build landing zones with policy guardrails, so identity, networking and security behave the same on-premises and in the cloud. New accounts start governed, not exposed.',
    outcome: 'A consistent, governed foundation for every workload, wherever it runs.',
    fitFor: [
      'You run on-prem and cloud as separate worlds',
      'New cloud accounts are created without guardrails',
      'Identity, network and security differ by platform',
    ],
    platforms: ['Terraform', 'AWS', 'Microsoft Azure', 'Google Cloud', 'Red Hat'],
    capabilities: [
      'Hybrid cloud reference architecture',
      'Landing zones with policy guardrails',
      'Network, identity and security integration',
      'Automation and infrastructure as code foundations',
      'Governance and tagging standards',
    ],
    deliverables: [
      'Target architecture and design documents',
      'Deployed landing zones',
      'Guardrail and policy set',
    ],
    pairsWith: ['CO-02', 'DP-03', 'MG-02'],
  },
  {
    slug: 'openshift-everywhere',
    code: 'DE-02',
    title: 'OpenShift Everywhere',
    stage: 'design',
    category: 'Design',
    engagement: 'Build · Run',
    image: '/images/catalogue/openshift-everywhere.jpg',
    shortSummary: 'One container platform across every environment, with a practical path to cloud-native delivery for your developers.',
    fullDescription: 'We design and deploy Red Hat OpenShift and Kubernetes across data centre and cloud, with integrated CI/CD, observability and DevSecOps, so clusters behave the same everywhere and developers get environments in days, not weeks.',
    outcome: 'Consistent deployment everywhere and a practical path to cloud-native delivery.',
    fitFor: [
      'Applications are moving to containers',
      'Clusters differ between data centre and cloud',
      'Developers wait too long for environments',
    ],
    platforms: ['Red Hat OpenShift', 'Kubernetes', 'SUSE Rancher', 'EKS', 'AKS', 'GKE'],
    capabilities: [
      'Container platform readiness and design',
      'Red Hat OpenShift and Kubernetes deployment',
      'Hybrid and multi-cloud cluster strategy',
      'Integrated CI/CD, observability and DevSecOps',
      'Cluster lifecycle and upgrades',
    ],
    deliverables: [
      'Platform design',
      'Running clusters with documentation',
      'Developer onboarding guide',
    ],
    pairsWith: ['DP-02', 'DP-03'],
  },

  // ── Deploy ───────────────────────────────────────────────
  {
    slug: 'infrastructure-hci-data-centre',
    code: 'DP-01',
    title: 'Infrastructure, HCI & Data Centre',
    stage: 'deploy',
    category: 'Deploy',
    engagement: 'Build',
    image: '/images/catalogue/infrastructure-hci-data-centre.jpg',
    shortSummary: 'Engineer the foundation, including AI-ready compute, with validated on-prem and hyper-converged builds.',
    fullDescription: 'We build on-premises and hyper-converged infrastructure on VMware, Nutanix and Sangfor, with compute, storage and network designed around real workload demand. GPU and accelerator-ready designs are included when AI is on the roadmap.',
    outcome: 'Infrastructure aligned with workload demand and validated for operational readiness.',
    fitFor: [
      'Hardware is due for refresh or consolidation',
      'Capacity planning is based on guesswork',
      'You need GPU-ready infrastructure for AI',
    ],
    platforms: ['VMware', 'Nutanix', 'Sangfor', 'Pure Storage', 'Dell EMC', 'NetApp', 'HPE'],
    capabilities: [
      'On-prem and HCI builds: VMware, Nutanix, Sangfor',
      'Compute, storage and network design',
      'Workload consolidation and performance tuning',
      'GPU and accelerator ready designs',
      'Lifecycle and capacity planning',
    ],
    deliverables: [
      'Validated infrastructure build',
      'As built documentation',
      'Capacity and refresh plan',
    ],
    pairsWith: ['CO-01', 'RC-01', 'AI-01'],
  },
  {
    slug: 'cloud-migration-app-modernisation',
    code: 'DP-02',
    title: 'Cloud Migration & App Modernisation',
    stage: 'deploy',
    category: 'Deploy',
    engagement: 'Build',
    image: '/images/catalogue/cloud-migration-app-modernisation.jpg',
    shortSummary: 'Move forward without losing what matters: staged migrations with native tools, rollback plans and validated workloads.',
    fullDescription: 'We discover dependencies, plan migration waves and then rehost, replatform, containerise or refactor each workload. Every move is validated for function, performance and access, with optimisation after cutover.',
    outcome: 'Change delivered in controlled stages, every workload validated in its new home.',
    fitFor: [
      'Workloads must move with minimal disruption',
      'Legacy applications slow down delivery',
      'You need a clear path, not a big bang',
    ],
    platforms: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Red Hat'],
    capabilities: [
      'Dependency discovery and migration planning',
      'Rehost, replatform, containerise or refactor',
      'Migration with native tools and rollback plans',
      'Validation of function, performance and access',
      'Post-migration optimisation',
    ],
    deliverables: [
      'Migration plan and wave schedule',
      'Migrated, validated workloads',
      'Optimisation report',
    ],
    pairsWith: ['CO-01', 'DE-01', 'DE-02'],
  },
  {
    slug: 'automation-iac-devsecops',
    code: 'DP-03',
    title: 'Automation, IaC & DevSecOps',
    stage: 'deploy',
    category: 'Deploy',
    engagement: 'Build',
    image: '/images/catalogue/automation-iac-devsecops.jpg',
    shortSummary: 'Replace repetitive effort with repeatable engineering: infrastructure as code, CI/CD pipelines and security built into delivery.',
    fullDescription: 'We codify infrastructure and policy, build CI/CD pipelines with GitOps, and scan for security in every stage of delivery. Routine operations become version-controlled runbooks, so execution is consistent and far less dependent on undocumented manual work.',
    outcome: 'Consistent execution and far less dependence on undocumented manual work.',
    fitFor: [
      'Provisioning is manual and inconsistent',
      'Changes are hard to trace or roll back',
      'Security checks happen too late in delivery',
    ],
    platforms: ['Terraform', 'Ansible', 'CloudFormation', 'GitLab CI', 'Jenkins', 'Azure DevOps', 'SonarQube'],
    capabilities: [
      'Infrastructure as code and policy as code',
      'CI/CD pipelines and GitOps',
      'Security scanning built into delivery',
      'Automated routine operations and runbooks',
      'Standard, version controlled builds',
    ],
    deliverables: [
      'Automation library',
      'Pipelines in production',
      'Runbooks and handover',
    ],
    pairsWith: ['DE-01', 'DE-02', 'MG-01'],
  },

  // ── Manage ───────────────────────────────────────────────
  {
    slug: 'managed-hybrid-cloud-operations',
    code: 'MG-01',
    title: 'Managed Hybrid Cloud Operations',
    stage: 'manage',
    category: 'Manage',
    engagement: 'Run',
    image: '/images/catalogue/managed-hybrid-cloud-operations.jpg',
    shortSummary: '24×7 operations across on-prem and cloud, with one pane of glass, defined service levels and predictive alerting.',
    fullDescription: 'We run your hybrid estate around the clock: monitoring and incident response, patching and change management, and capacity and cost reviews. One operating view covers on-prem and cloud, with predictive alerting and AI-driven insights on top.',
    outcome: 'A structured operating model with clear service levels and escalation.',
    fitFor: [
      'Your team spends its time firefighting',
      'Monitoring differs across platforms',
      'You need 24×7 cover without building a NOC',
    ],
    platforms: ['Prometheus', 'Grafana', 'ELK Stack', 'Cloud native monitoring'],
    capabilities: [
      '24×7 monitoring and incident response',
      'One pane of glass across on-prem and cloud',
      'Patching, lifecycle and change management',
      'Capacity, cost and performance reviews',
      'Predictive alerting and AI driven insights',
    ],
    deliverables: [
      'Defined service levels',
      'Monthly service reports',
      'Continuous improvement plan',
    ],
    pairsWith: ['MG-02', 'RC-01'],
  },
  {
    slug: 'security-compliance-operations',
    code: 'MG-02',
    title: 'Security & Compliance Operations',
    stage: 'manage',
    category: 'Manage',
    engagement: 'Assess · Run',
    image: '/images/catalogue/security-compliance-operations.jpg',
    shortSummary: 'Security and compliance managed as a routine, not a yearly scramble, mapped to ISO 27001, APRA and Essential Eight.',
    fullDescription: 'We put zero trust controls in place, review posture and remediate findings, and map controls to ISO 27001, APRA and the Essential Eight. Audit evidence is collected continuously, so audits arrive to a register that is already up to date.',
    outcome: 'Security and compliance managed as a routine, not a yearly scramble.',
    fitFor: [
      'Audits arrive and evidence is hard to find',
      'Security posture differs by platform',
      'Regulators expect frameworks to be followed',
    ],
    platforms: ['ISO 27001', 'APRA', 'Essential Eight'],
    capabilities: [
      'Zero trust architecture and controls',
      'Security posture reviews and remediation',
      'Compliance mapping to ISO 27001, APRA and Essential Eight',
      'Audit evidence collection',
      'Vulnerability and configuration management',
    ],
    deliverables: [
      'Control and evidence register',
      'Posture reports',
      'Remediation tracker',
    ],
    pairsWith: ['DE-01', 'RC-01'],
  },

  // ── Recover ──────────────────────────────────────────────
  {
    slug: 'dr-ransomware-protection',
    code: 'RC-01',
    title: 'DR as a Service & Ransomware Protection',
    stage: 'recover',
    category: 'Recover',
    engagement: 'Build · Run',
    image: '/images/catalogue/dr-ransomware-protection.jpg',
    shortSummary: 'Recovery you can prove: end-to-end disaster recovery, immutable backups and automated recovery drills.',
    fullDescription: 'We design end-to-end disaster recovery across on-prem, hybrid and cloud, with cross-cloud replication, immutable and air-gapped backups, and recovery drills that run automatically. Targets are defined in every agreement and reported for compliance.',
    outcome: 'Recovery you can prove, with targets defined in every agreement.',
    fitFor: [
      'Recovery has never been tested end to end',
      'Ransomware is a board-level concern',
      'Data lives across clouds and sites',
    ],
    platforms: ['Veeam', 'Zerto', 'Nutanix Leap', 'Cohesity', 'Commvault', 'VMware SRM'],
    capabilities: [
      'End to end DR across on-prem, hybrid and cloud',
      'Cross-cloud replication and failover',
      'Immutable and air gapped backups',
      'Automated recovery drills and validation',
      'Compliance reporting',
    ],
    deliverables: [
      'Protection coverage map',
      'Tested recovery runbooks',
      'Defined RTO, RPO and retention',
    ],
    pairsWith: ['DP-01', 'MG-01'],
  },

  // ── Sovereign AI ─────────────────────────────────────────
  {
    slug: 'sovereign-ai-platform',
    code: 'AI-01',
    title: 'Sovereign AI Platform',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Build · Run',
    image: '/images/catalogue/sovereign-ai-platform.jpg',
    shortSummary: 'AI infrastructure and MLOps under your control, on-premises, hybrid or air-gapped, with data that stays in your jurisdiction.',
    fullDescription: 'We build AI-ready infrastructure with GPUs, accelerators and fast networking, add data-resident storage, and run an end-to-end MLOps pipeline from ingestion and training through deployment and retraining. CI/CD for models keeps delivery secure and reproducible.',
    outcome: 'AI that is compliant, high performing and fully under your control.',
    fitFor: [
      'AI projects need data to stay in your jurisdiction',
      'Public AI services do not meet compliance needs',
      'Models are built but never reach production',
    ],
    platforms: ['GPU and accelerator platforms', 'MLOps pipelines'],
    capabilities: [
      'AI ready infrastructure: GPUs, accelerators, fast networking',
      'Data resident storage',
      'On-prem, hybrid or air gapped deployment',
      'End to end MLOps: ingestion, training, deployment, retraining',
      'CI/CD for models with secure, reproducible delivery',
    ],
    deliverables: [
      'Sovereign AI architecture',
      'Running AI platform',
      'MLOps pipelines',
    ],
    pairsWith: ['DP-01', 'MG-02', 'AI-02'],
  },
  {
    slug: 'model-rag-services',
    code: 'AI-02',
    title: 'Model & RAG Services',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Build · Run',
    image: '/images/catalogue/model-rag-services.jpg',
    shortSummary: 'Turn your own data into trusted AI, with fine-tuned models, sovereign RAG pipelines and explainable, audited answers.',
    fullDescription: 'We fine-tune pre-trained models on your data and build RAG pipelines that combine your knowledge with LLMs, inside your environment. Document assistants and regulated Q&A are monitored for drift, bias and anomalies, with audit trails for every decision.',
    outcome: 'Accurate, explainable AI built on your data, without it leaving your environment.',
    fitFor: [
      'You want AI assistants trained on internal knowledge',
      'Generic models do not understand your domain',
      'You must explain and audit AI decisions',
    ],
    platforms: ['NLP', 'Vision', 'Generative AI', 'Predictive analytics'],
    capabilities: [
      'Fine-tuning of pre-trained models on your data',
      'RAG as a Service: sovereign retrieval pipelines with LLMs',
      'Document assistants and regulated Q&A',
      'Model observability: drift, bias and anomalies',
      'Explainability, audit trails and feedback loops',
    ],
    deliverables: [
      'Tuned models or RAG pipeline',
      'Observability dashboards',
      'Audit and governance pack',
    ],
    pairsWith: ['AI-01', 'MG-02'],
  },
  {
    slug: 'ai-strategy-governance',
    code: 'AI-03',
    title: 'AI Strategy & Governance',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Assess',
    image: '/images/catalogue/ai-strategy-governance.jpg',
    shortSummary: 'Start AI with a plan, not a pilot that goes nowhere: a readiness assessment, prioritised use cases and an approved governance framework.',
    fullDescription: 'We assess your data, skills, infrastructure and risk, then run use-case workshops with a business case for each priority. You get an AI policy, model risk and approval framework, data residency mapping for AI workloads and a roadmap from first pilot to production scale.',
    outcome: 'A clear, governed AI roadmap that leadership, risk and IT all agree on.',
    fitFor: [
      'Leadership wants AI but there is no clear starting point',
      'Data residency and model risk are not yet defined',
      'Teams use AI tools with no common rules',
    ],
    platforms: ['Vendor-neutral AI readiness toolkit', 'Governance frameworks'],
    capabilities: [
      'AI readiness assessment: data, skills, infrastructure and risk',
      'Use case discovery workshops with a business case for each priority',
      'AI policy, model risk and approval framework',
      'Data residency and compliance mapping for AI workloads',
      'Roadmap from first pilot to production scale',
    ],
    deliverables: [
      'AI readiness report',
      'Prioritised use case portfolio',
      'AI policy and governance pack',
    ],
    pairsWith: ['CO-01', 'AI-01', 'MG-02'],
  },
  {
    slug: 'gpu-private-llm-hosting',
    code: 'AI-04',
    title: 'GPU & Private LLM Hosting',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Build · Run',
    image: '/images/catalogue/gpu-private-llm-hosting.jpg',
    shortSummary: 'Run large models on infrastructure you control, with GPU compute as a service, private LLM endpoints and predictable cost.',
    fullDescription: 'We design the GPU cluster and fabric, provide GPU compute on your premises or in an approved region, and host open and licensed models behind private endpoints with autoscaling. Capacity, utilisation and cost are reported, so inference cost stays predictable.',
    outcome: 'Fast, private AI with predictable cost and no data leaving your control.',
    fitFor: [
      'You need GPU capacity without a long hardware project',
      'Sensitive prompts and data cannot go to public AI services',
      'Inference cost and speed are hard to predict',
    ],
    platforms: ['NVIDIA GPU platforms and NIM', 'KServe', 'All-flash NVMe', 'Ceph and S3 object storage'],
    capabilities: [
      'GPU cluster design: NVLink, InfiniBand or RDMA fabric and NVMe storage',
      'GPU compute as a service, on your premises or in an approved region',
      'Private LLM hosting with open and licensed models',
      'Inference serving with model gateways and autoscaling',
      'Capacity, utilisation and cost reporting',
    ],
    deliverables: [
      'GPU platform design',
      'Private LLM endpoints',
      'Capacity and cost dashboard',
    ],
    pairsWith: ['DP-01', 'AI-01', 'AI-05'],
  },
  {
    slug: 'applied-agentic-ai',
    code: 'AI-05',
    title: 'Applied & Agentic AI',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Build · Run',
    image: '/images/catalogue/applied-agentic-ai.jpg',
    shortSummary: 'Put AI to work inside real business processes, with agents that complete multi-step tasks under human approval.',
    fullDescription: 'We build AI agents that complete multi-step tasks with human approval, a secure AI workspace for chat, knowledge search and document AI, and integrations with your CRM, ERP, ticketing and contact-centre systems. Every agent runs with guardrails, usage limits and audit trails.',
    outcome: 'AI that finishes real work, measured against agreed targets.',
    fitFor: [
      'Staff repeat the same lookups, forms and replies every day',
      'Pilots answer questions but cannot complete tasks',
      'AI must work with your systems and approvals',
    ],
    platforms: ['Red Hat OpenShift AI', 'Milvus', 'pgvector', 'Open APIs'],
    capabilities: [
      'AI agents that complete multi-step tasks with human approval',
      'Secure AI workspace: chat, knowledge search and document AI',
      'Document extraction, classification and summaries',
      'Integration with CRM, ERP, ticketing and contact centre systems',
      'Guardrails, usage limits and audit trails for every agent',
    ],
    deliverables: [
      'Agent or assistant in production',
      'Integration and API layer',
      'Usage and quality reporting',
    ],
    pairsWith: ['AI-02', 'AI-04', 'DP-03'],
  },
  {
    slug: 'ai-operations-enablement',
    code: 'AI-06',
    title: 'AI Operations & Enablement',
    stage: 'sovereign-ai',
    category: 'Sovereign AI',
    engagement: 'Run',
    image: '/images/catalogue/ai-operations-enablement.jpg',
    shortSummary: 'Keep AI accurate, secure and improving after go-live, with 24×7 monitoring, drift reviews and training for your teams.',
    fullDescription: 'We monitor AI platforms, models and GPU capacity around the clock, review model quality and drift with retraining when needed, and protect access, prompts and data. Models, vectors and pipelines are covered by backup and disaster recovery, and your team is trained to run the estate itself.',
    outcome: 'An AI estate that stays reliable and compliant long after go-live.',
    fitFor: [
      'Models go live and nobody owns them afterwards',
      'Drift, cost or misuse is found only after users complain',
      'Your team needs the skills to run AI itself',
    ],
    platforms: ['Prometheus', 'Grafana', 'Model observability', 'GPU monitoring'],
    capabilities: [
      '24×7 monitoring of AI platforms, models and GPU capacity',
      'Model quality and drift reviews, with retraining when needed',
      'AI security: access control, prompt and data protection',
      'Backup and disaster recovery for models, vectors and pipelines',
      'Training and knowledge transfer for your teams',
    ],
    deliverables: [
      'AI service levels',
      'Monthly AI performance report',
      'Runbooks and training',
    ],
    pairsWith: ['MG-01', 'MG-02', 'RC-01'],
  },
];

export const deploymentModels = [
  {
    name: 'On-premises',
    detail: 'Your data centre',
    description: 'AI platforms built and run inside your own facilities, with full physical control of data and models.',
  },
  {
    name: 'Hybrid',
    detail: 'Policy based placement',
    description: 'Each workload is placed on-premises or in an approved region by policy, keeping sensitive data local.',
  },
  {
    name: 'Air gapped',
    detail: 'Fully isolated',
    description: 'Disconnected environments for the most sensitive workloads, with no path to public AI services.',
  },
];

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  /** Typical challenges this industry brings to technology work */
  challenges: string[];
  /** Catalogue codes of the services most relevant to this industry */
  services: string[];
}

export const industries: Industry[] = [
  {
    slug: 'government',
    name: 'Government & Public Sector',
    summary: 'Citizen-facing platforms and internal systems that must keep data in-country, stay auditable and remain available during incidents.',
    challenges: [
      'Sensitive citizen data that must stay under local control',
      'Audit evidence needed for every change and access',
      'Aging estates that need modernising without service disruption',
    ],
    services: ['AI-01', 'AI-03', 'MG-02', 'DE-01'],
  },
  {
    slug: 'banking-financial',
    name: 'Banking & Financial Services',
    summary: 'Regulated, always-on platforms where recovery targets, security evidence and controlled AI adoption are non-negotiable.',
    challenges: [
      'Regulatory frameworks such as APRA and Essential Eight to evidence',
      'Recovery from ransomware that has never been tested end to end',
      'Model risk and data residency for AI in customer-facing workflows',
    ],
    services: ['MG-02', 'RC-01', 'AI-02', 'AI-03'],
  },
  {
    slug: 'telecommunications',
    name: 'Telecommunications',
    summary: 'Network and service platforms running at scale, where containers, operations and capacity planning decide the customer experience.',
    challenges: [
      'Consistent container platforms across data centres and clouds',
      '24×7 operations for networks spanning many sites',
      'Capacity planning for hardware refresh and GPU-ready workloads',
    ],
    services: ['DE-02', 'MG-01', 'DP-01'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    summary: 'Clinical and administrative systems where availability, recovery and privacy protect patients and staff.',
    challenges: [
      'Recovery of clinical systems within agreed time targets',
      'Privacy and audit controls for patient data',
      'Document-heavy workflows that AI could help, if kept private',
    ],
    services: ['RC-01', 'MG-02', 'AI-02', 'AI-05'],
  },
  {
    slug: 'utilities-manufacturing',
    name: 'Utilities & Manufacturing',
    summary: 'Operational estates where infrastructure reliability, recovery and private AI on plant and asset data matter most.',
    challenges: [
      'Infrastructure that must be refreshed without stopping production',
      'Operational data that cannot leave the site or region',
      'Monitoring across remote assets and facilities',
    ],
    services: ['DP-01', 'MG-01', 'AI-04', 'RC-01'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    summary: 'Digital storefronts and back-office platforms that must scale for peak demand while keeping cloud spend under control.',
    challenges: [
      'Cloud spend that grows faster than visibility into cost',
      'Migrating legacy commerce platforms without downtime',
      'Peak-season capacity with predictable operating cost',
    ],
    services: ['CO-02', 'DP-02', 'MG-01'],
  },
];
