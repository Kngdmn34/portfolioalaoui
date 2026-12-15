export type LinkIcon = "mail" | "phone" | "web" | "github" | "linkedin";

export const profile = {
  name: "Anass Harma Alaoui",
  role: "Cloud Security Engineer",
  location: "Based in Morocco",
  // Set to an empty string to hide the status line in the About badge.
  availability: "Open to new opportunities",
  bio: "Cloud Security Engineer focused on Microsoft 365, Intune, Entra ID, and Zero Trust. I build secure cloud environments and ship practical tools that make operations simpler.",
  links: [
    { label: "Email", href: "mailto:anassdrake@gmail.com", display: "anassdrake@gmail.com", icon: "mail" },
    { label: "Phone", href: "tel:+212696587335", display: "+212 696 587 335", icon: "phone" },
    { label: "GitHub", href: "https://github.com/kngdmn34", display: "github.com/kngdmn34", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/harmaalaouianass", display: "linkedin.com/in/harmaalaouianass", icon: "linkedin" },
  ] as { label: string; href: string; display: string; icon: LinkIcon }[],
};

export const education = [
  { degree: "Bootcamps — Computer Science & AI", period: "2019 — 2022" },
  { degree: "OFPPT — Technicien Spécialisé Commerce", period: "2020 — 2022" },
  { degree: "Baccalauréat — Sciences Économiques", period: "2018" },
];

export type Certification = {
  code: string;
  title: string;
  issuer: string;
  status: string;
};

export const certifications: Certification[] = [
  {
    code: "SC-200",
    title: "Security Operations Analyst",
    issuer: "Microsoft",
    status: "In progress",
  },
];

export type SkillIconKey = "cloud" | "layers" | "code" | "terminal" | "support";

export type SkillSubgroup = {
  name: string;
  /** Optional one-line context shown under the subgroup label. */
  note?: string;
  items: string[];
};

export type SkillGroup = {
  category: string;
  summary: string;
  icon: SkillIconKey;
  subgroups: SkillSubgroup[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Cloud and security",
    summary: "Microsoft cloud, endpoint and AWS security engineering, plus DevOps tooling",
    icon: "cloud",
    subgroups: [
      {
        name: "Endpoint management — Intune",
        note: "Provisioning, policy, apps, updates and endpoint security across Windows, iOS, Android and macOS.",
        items: [
          "Microsoft Intune",
          "Windows Autopilot",
          "Configuration & compliance policies",
          "App protection (MAM)",
          "Win32 app packaging",
          "Endpoint security, BitLocker & LAPS",
        ],
      },
      {
        name: "Identity and access — Entra ID",
        note: "Identity lifecycle, authentication, conditional access and privileged access.",
        items: [
          "Microsoft Entra ID",
          "Conditional Access",
          "MFA & authentication strengths",
          "Privileged Identity Management (PIM)",
          "SSO & SCIM provisioning",
          "Hybrid identity & Entra Connect",
        ],
      },
      {
        name: "Microsoft 365 security",
        note: "Defender XDR, Exchange Online Protection and Microsoft Purview.",
        items: [
          "Defender for Endpoint",
          "Defender for Office 365",
          "Defender XDR & advanced hunting",
          "Exchange Online Protection",
          "Purview DLP & sensitivity labels",
          "ISO 27001 controls",
          "Secure Score & baselines",
        ],
      },
      {
        name: "AWS cloud",
        note: "Identity, networking, workload security and cost governance.",
        items: [
          "AWS IAM & permission boundaries",
          "IAM Identity Center (SSO)",
          "VPC, security groups & NACLs",
          "EC2, S3 & Lambda",
          "KMS & Secrets Manager",
          "CloudTrail, Config & Security Hub",
        ],
      },
      {
        name: "Zero Trust and monitoring",
        note: "Verify explicitly, least privilege, assume breach — and prove it with telemetry.",
        items: [
          "Zero Trust architecture",
          "Least privilege access",
          "Network segmentation",
          "Microsoft Sentinel (SIEM/SOAR)",
          "KQL & Log Analytics",
          "Threat hunting & incident response",
        ],
      },
      {
        name: "DevOps",
        items: [
          "Git & GitHub",
          "GitHub Actions",
          "Jenkins",
          "GitLab CI",
          "Docker",
          "Docker Compose",
          "Kubernetes",
          "Helm",
          "Terraform",
          "Ansible",
          "Argo CD",
          "Prometheus",
          "Grafana",
          "Linux & Bash",
          "Nginx",
        ],
      },
    ],
  },
  {
    category: "System design",
    summary: "Edge traffic, scaling, data, messaging and reliability patterns",
    icon: "layers",
    subgroups: [
      {
        name: "Edge and traffic",
        note: "Getting requests to the right service, safely and at volume.",
        items: [
          "Nginx load balancing & reverse proxy",
          "Rate & connection limiting",
          "API gateway & routing",
          "TLS termination & HTTP/2",
          "CDN & edge caching",
          "WAF & DDoS protection",
        ],
      },
      {
        name: "Scalability and performance",
        note: "Scaling out without collapsing the database or the network.",
        items: [
          "Horizontal & vertical scaling",
          "Stateless services",
          "Caching (Redis, CDN)",
          "Database read replicas",
          "Sharding & partitioning",
          "Autoscaling & capacity planning",
        ],
      },
      {
        name: "Data and consistency",
        note: "Choosing the right consistency and transaction model per workload.",
        items: [
          "CAP theorem & consistency models",
          "ACID vs BASE",
          "Idempotency keys",
          "Saga pattern",
          "Indexing & query plans",
          "Replication & failover",
        ],
      },
      {
        name: "Messaging and async",
        note: "Decoupling services with queues and events.",
        items: [
          "Message queues (SQS, RabbitMQ)",
          "Pub/sub (SNS, EventBridge)",
          "Event-driven architecture",
          "Dead-letter queues & retries",
          "Outbox pattern",
          "Streaming (Kafka)",
        ],
      },
      {
        name: "Reliability and operations",
        note: "Designing for failure, then proving the design holds.",
        items: [
          "Circuit breakers",
          "Timeouts & retries",
          "Observability (logs, metrics, traces)",
          "SLOs & error budgets",
          "Blue/green & canary deploys",
          "Multi-AZ & disaster recovery",
        ],
      },
    ],
  },
  {
    category: "Web and development",
    summary: "Full-stack product work from interface to persistence",
    icon: "code",
    subgroups: [
      {
        name: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js / WebGL"],
      },
      {
        name: "Backend",
        items: ["Node.js", "REST APIs", "Custom JWT auth", "PHP & WordPress", "Authentication flows"],
      },
      {
        name: "Data",
        items: ["PostgreSQL", "MongoDB", "Cosmos DB", "localStorage persistence", "SQL & data modelling"],
      },
    ],
  },
  {
    category: "Scripting and automation",
    summary: "Repeatable administration instead of manual clicks",
    icon: "terminal",
    subgroups: [
      {
        name: "Languages and APIs",
        items: ["PowerShell", "Microsoft Graph API", "Bash & Linux", "KQL"],
      },
      {
        name: "Automation",
        items: [
          "Bulk device & user provisioning",
          "Log parsing & reporting",
          "CI/CD automation",
        ],
      },
    ],
  },
  {
    category: "Operations and service",
    summary: "Enterprise support, service delivery and clear communication",
    icon: "support",
    subgroups: [
      {
        name: "Service management",
        items: [
          "ITIL incident management",
          "Tier 2/3 escalation",
          "SLA & ticket triage",
        ],
      },
      {
        name: "Platforms and support",
        items: [
          "Microsoft 365 admin center",
          "Exchange Online administration",
          "Amadeus GDS",
          "Technical documentation & communication",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href: string;
  logo?: string;
};

export const projects: Project[] = [
  {
    name: "Intune Log Collector",
    description:
      "Cross-platform CLI that collects Microsoft Intune endpoint logs — Event Viewer, IME, MDM diagnostics, registry, profiles and journald — then generates a root-cause diagnosis report for policy and app deployment issues.",
    tags: ["Python", "Intune", "PowerShell", "Windows", "macOS", "Linux"],
    href: "https://github.com/Kngdmn34/intune-log-collector",
  },
  {
    name: "Cove",
    description:
      "Calm, local-first task workspace — capture in plain words, see what is due today, and focus on one thing at a time. Guest mode runs entirely in the browser; the full Next.js, Node.js, and PostgreSQL stack ships with Docker behind Nginx.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Nginx", "AWS"],
    href: "https://cove-workspace.vercel.app/welcome",
    logo: "/projects/cove-logo.svg",
  },
];

export const recommendations = [
  {
    name: "Raquel Carvalho",
    role: "Senior Technical Advisor at Microsoft",
    logo: "/logos/microsoft.svg",
    comment:
      "I found him to be an active learner with strong analytical and problem-solving skills. He demonstrated a solid understanding of the Microsoft Azure environment and was able to effectively analyze and resolve technical challenges. He also showed the ability to work well under pressure and adapt quickly to new situations.",
  },
   {
    name: "Zine Abidin Ajlal",
    role: "Senior at Qatar Airways",
    logo: "/logos/qatar-airways.svg",
    comment:
      "Anas was working with Linux and Bash, as well as the Amadeus CLI. He was always looking for shortcuts and efficient ways to find solutions. He had a practical approach to problem-solving and knew how to find effective solutions quickly."
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  summary: string;
  highlights?: string[];
  /** Labelled rows for a role with several distinct areas of ownership. */
  areas?: { label: string; detail: string }[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Cloud Security Engineer",
    org: "Polymorpho",
    period: "Feb 2026 — Aug 2026",
    summary:
      "Owned Microsoft 365 and cloud security across identity, endpoints, data and infrastructure — designing the Zero Trust controls, measuring them against baselines, and driving new tooling from research to rollout.",
    areas: [
      {
        label: "Tenant",
        detail:
          "Microsoft 365 admin center: users, licences, Exchange Online, SharePoint, Teams and tenant-wide policy for a tenant under 500 users.",
      },
      {
        label: "Identity",
        detail:
          "Entra ID: groups, licence assignment, SSPR, PIM and access reviews for joiners, movers and leavers.",
      },
      {
        label: "Zero Trust",
        detail:
          "Investigated and implemented Zero Trust across the tenant — Conditional Access, MFA, least privilege and Secure Score against baselines.",
      },
      {
        label: "Devices",
        detail:
          "Intune and Autopilot: enrolment, Win32/MSI packaging, ring rollout (pilot → broad), compliance and configuration profiles on up to 250 devices.",
      },
      {
        label: "Security",
        detail:
          "Defender for Endpoint and Office 365, Exchange Online Protection and alert triage.",
      },
      {
        label: "Data",
        detail:
          "Purview: sensitivity labels, DLP, retention, insider risk, communication compliance, audit and eDiscovery, supporting ISO 27001 controls.",
      },
      {
        label: "Cloud",
        detail:
          "Azure and AWS: VMs, IAM roles, policies, VPC and S3, hybrid machines on Azure Arc, plus the access DevOps needed to deploy.",
      },
    ],
  },
  {
    role: "Azure MDM Support Engineer",
    org: "Microsoft",
    period: "Aug 2024 — Feb 2026",
    summary:
      "Escalation owner for Microsoft Intune and endpoint management at enterprise scale — diagnosing service-side failures, driving product fixes, and carrying each case from first report to resolution.",
    areas: [
      {
        label: "Support",
        detail:
          "Tier-2/3 owner for large enterprise tenants, handling 20–40 cases a week end to end through an ITIL-based ticket workflow.",
      },
      {
        label: "Triage",
        detail:
          "Diagnosed across the full endpoint stack — Autopilot, co-management, MECM, Defender, Windows 365, Windows Update for Business, Graph API and PowerShell.",
      },
      {
        label: "Diagnostics",
        detail:
          "Used KQL against Intune backend telemetry to separate tenant misconfiguration from service-side defects.",
      },
      {
        label: "Data",
        detail:
          "Reconstructed device state and sync failures from Cosmos DB, shortening the path to root cause.",
      },
      {
        label: "Devices",
        detail:
          "Corporate and BYOD fleets across Windows, iOS, Android and macOS — Autopilot, Hybrid Join, hybrid enrolment and GPO, resolving GPO/Intune conflicts.",
      },
      {
        label: "Security",
        detail:
          "Onboarded enterprise tenants to Defender for Endpoint and Entra ID, resolving policy, enrolment and authentication issues.",
      },
      {
        label: "Escalation",
        detail:
          "Took confirmed bugs to engineering with evidence and repro steps, brought in the owning team on cross-product cases, and returned the fix to the customer.",
      },
      {
        label: "Incidents",
        detail:
          "Handled Severity A customer calls independently — explaining the issue, gathering details, discussing options and delivering a workaround within 1–2 days.",
      },
      {
        label: "Case notes",
        detail:
          "Kept a complete case record from first report to resolution — symptoms, diagnostics, actions and outcome.",
      },
    ],
  },
  {
    role: "Web Application Developer",
    org: "Veyoune",
    period: "Feb 2024 — Jul 2024",
    summary:
      "Built client-facing web applications in Next.js and Node.js, and worked with the team on the system design and security decisions behind them.",
    areas: [
      {
        label: "Frontend",
        detail:
          "Next.js, React and TypeScript, including interactive 3D experiences with Three.js and WebGL.",
      },
      {
        label: "Backend",
        detail:
          "Node.js services and APIs, plus WordPress and PHP themes and plugins for CMS-driven sites.",
      },
      {
        label: "Design",
        detail:
          "Applied system design fundamentals with the team — data flow and component structure — before building.",
      },
      {
        label: "Security",
        detail:
          "Implemented the security decisions taken with the team: input validation, session handling and protecting customer data.",
      },
    ],
  },
  {
    role: "Customer Support Agent — Amadeus GDS",
    org: "Qatar Airways",
    period: "Aug 2022 — Apr 2023",
    summary:
      "Handled Qatar Airways bookings on Amadeus end to end — PNRs, ticketing, refunds and customer contacts — while watching system health.",
    areas: [
      {
        label: "PNR",
        detail:
          "Managed passenger name records in Amadeus — bookings, ticketing, refunds, reissues and itinerary changes.",
      },
      {
        label: "Customer",
        detail:
          "High-volume, multilingual contacts handled with active listening; consistently met quality, handle-time and first-contact KPIs.",
      },
      {
        label: "Systems",
        detail:
          "Watched queue and system health each shift, working with back-office engineers when a critical issue hit.",
      },
      {
        label: "Scripts",
        detail:
          "Wrote Linux bash scripts to automate repetitive back-office tasks and cut manual handling.",
      },
    ],
  },
];
