export type LinkIcon = "mail" | "phone" | "web" | "github" | "linkedin";

export const profile = {
  name: "Anass Harma Alaoui",
  role: "Cloud Security Engineer",
  location: "Based in Morocco",
  // Set to an empty string to hide the status line in the About badge.
  availability: "Open to new opportunities",
  bio: "Cloud Security Engineer and Full-Stack Developer with a proven track record across enterprise IT, cybersecurity, and web development. Specialises in Microsoft 365, Intune, Entra ID, and Zero Trust architecture, with hands-on expertise in AWS IAM, EC2, VPC, and cloud-native security. Experienced in backend telemetry analysis using KQL and Cosmos DB. Multilingual communicator with strong client-service background.",
  links: [
    { label: "Email", href: "mailto:anassdrake@gmail.com", display: "anassdrake@gmail.com", icon: "mail" },
    { label: "Phone", href: "tel:+212696587335", display: "+212 696 587 335", icon: "phone" },
    { label: "Portfolio", href: "https://anasalaoui.netlify.app", display: "anasalaoui.netlify.app", icon: "web" },
    { label: "GitHub", href: "https://github.com/kngdmn34", display: "github.com/kngdmn34", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/harmaalaouianass", display: "linkedin.com/in/harmaalaouianass", icon: "linkedin" },
  ] as { label: string; href: string; display: string; icon: LinkIcon }[],
};

export const education = [
  { degree: "Bootcamps — Computer Science & AI", period: "2019 — 2022" },
  { degree: "OFPPT — Technicien Spécialisé Commerce", period: "2020 — 2022" },
  { degree: "Baccalauréat — Sciences Économiques", period: "2018" },
];

export const languages = ["Arabic", "French", "English", "German"];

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
    summary: "Microsoft cloud, endpoint and AWS security engineering",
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
      {
        name: "Tooling",
        items: ["Git & GitHub", "Vercel & Netlify", "CI/CD pipelines", "Docker", "npm run dev"],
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

export const projects = [
  {
    name: "Intune Log Collector",
    description:
      "Cross-platform CLI that collects Microsoft Intune endpoint logs — Event Viewer, IME, MDM diagnostics, registry, profiles and journald — then generates a root-cause diagnosis report for policy and app deployment issues.",
    tags: ["Python", "Intune", "PowerShell", "Windows", "macOS", "Linux"],
    href: "https://github.com/Kngdmn34/intune-log-collector",
  },
  {
    name: "Nofira",
    description:
      "Calm task workspace for home servers — local-first, individual-mode task app with ritual persistence, focus sessions, anti-anxiety overdue handling, and system theme cycling.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "PostgreSQL"],
    href: "https://nofira.vercel.app/welcome",
  },
  {
    name: "Nightshift",
    description:
      "A focus timer for late-night work sessions, with ambient soundscapes that shift as your session progresses.",
    tags: ["Next.js", "Web Audio API", "PWA"],
    href: "#",
  },
  {
    name: "Ledgerly",
    description:
      "Expense tracking for freelancers — quick capture, automatic categorisation, and a monthly clarity report.",
    tags: ["React Native", "Supabase"],
    href: "#",
  },
  {
    name: "Atlas Notes",
    description:
      "A note-taking app that turns your notes into a linked map of ideas as you write, instead of after the fact.",
    tags: ["TypeScript", "Graph rendering"],
    href: "#",
  },
];

export const recommendations = [
  {
    name: "Raquel Carvalho",
    role: "Senior Technical Advisor at Microsoft",
    comment:
      "I found him to be an active learner with strong analytical and problem-solving skills. He demonstrated a solid understanding of the Microsoft Azure environment and was able to effectively analyze and resolve technical challenges. He also showed the ability to work well under pressure and adapt quickly to new situations.",
  },
   {
    name: "Zine Abidin Ajlal",
    role: "Senior at Qatar Airways",
    comment:
      "Anas was working with Linux and Bash, as well as the Amadeus CLI. He was always looking for shortcuts and efficient ways to find solutions. He had a practical approach to problem-solving and knew how to find effective solutions quickly."
  },
];

export const experience = [
  {
    role: "Cloud Security Engineer",
    org: "Polymorpho",
    period: "Feb 2026 — Present",
    summary:
      "Architecting and enforcing a Zero Trust security model across identity, devices, applications, and network layers.",
    highlights: [
      "Administer Microsoft Intune and Entra ID, enforcing compliance policies and conditional access",
      "Design AWS IAM policies and permission boundaries across EC2, S3, VPC, Lambda, and CloudTrail",
      "Oversee the M365 security stack (Defender for Endpoint, EOP, Compliance Center) and drive FinOps on cloud spend",
    ],
  },
  {
    role: "Azure MDM Support Engineer",
    org: "Microsoft",
    period: "Aug 2024 — Feb 2026",
    summary:
      "Delivered Tier-2/3 support for Microsoft Intune, Endpoint Manager, and co-management for large enterprise customers.",
    highlights: [
      "Diagnosed enrollment failures and compliance drift with KQL against Intune backend telemetry",
      "Queried Cosmos DB to investigate device state and sync failures, cutting mean time to resolution",
      "Managed corporate and BYOD fleets across Windows, iOS, Android, and macOS via Autopilot and Hybrid Join",
    ],
  },
  {
    role: "Web Application Developer",
    org: "Veyoune",
    period: "Feb 2024 — Jul 2024",
    summary:
      "Built interactive, client-facing 3D web applications and maintained CMS-based sites within an agile team.",
    highlights: [
      "Developed interactive 3D web apps with Next.js and Three.js in TypeScript",
      "Built and maintained WordPress/PHP solutions, including custom themes and plugins",
    ],
  },
  {
    role: "Customer Support Agent — Amadeus GDS",
    org: "Qatar Airways",
    period: "Aug 2022 — Apr 2023",
    summary:
      "Handled high-volume, multilingual customer contacts for flight bookings, itinerary changes, and travel queries.",
    highlights: [
      "Managed reservations, ticketing, refunds, and passenger records via Amadeus GDS",
      "Consistently exceeded KPIs for call quality, handle time, and first-contact resolution",
    ],
  },
];
