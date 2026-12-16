type En = typeof import("./content");

export const profile: En["profile"] = {
  name: "Anass Harma Alaoui",
  role: "Ingénieur en sécurité cloud",
  location: "Basé au Maroc",
  // Chaîne vide pour masquer la ligne de statut dans le badge À propos.
  availability: "Ouvert à de nouvelles opportunités",
  bio: "Ingénieur en sécurité cloud spécialisé dans Microsoft 365, Intune, Entra ID et Zero Trust. Je construis des environnements cloud sécurisés et je développe des outils concrets qui simplifient les opérations.",
  links: [
    { label: "E-mail", href: "mailto:anassdrake@gmail.com", display: "anassdrake@gmail.com", icon: "mail" },
    { label: "Téléphone", href: "tel:+212696587335", display: "+212 696 587 335", icon: "phone" },
    { label: "GitHub", href: "https://github.com/kngdmn34", display: "github.com/kngdmn34", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/harmaalaouianass", display: "linkedin.com/in/harmaalaouianass", icon: "linkedin" },
  ],
};

export const education: En["education"] = [
  { degree: "Bootcamps — Informatique et IA", period: "2019 — 2022" },
  { degree: "OFPPT — Technicien Spécialisé Commerce", period: "2020 — 2022" },
  { degree: "Baccalauréat — Sciences Économiques", period: "2018" },
];

export const certifications: En["certifications"] = [
  {
    code: "SC-200",
    title: "Analyste des opérations de sécurité",
    issuer: "Microsoft",
    status: "En cours",
  },
];

export const skillGroups: En["skillGroups"] = [
  {
    category: "Cloud et sécurité",
    summary: "Ingénierie cloud Microsoft, sécurité des terminaux et AWS, ainsi que les outils DevOps",
    icon: "cloud",
    subgroups: [
      {
        name: "Gestion des terminaux — Intune",
        note: "Provisioning, stratégies, applications, mises à jour et sécurité des terminaux sur Windows, iOS, Android et macOS.",
        items: [
          "Microsoft Intune",
          "Windows Autopilot",
          "Politiques de configuration et de conformité",
          "Protection des applications (MAM)",
          "Packaging d’applications Win32",
          "Sécurité des terminaux, BitLocker et LAPS",
        ],
      },
      {
        name: "Identité et accès — Entra ID",
        note: "Cycle de vie des identités, authentification, accès conditionnel et accès privilégié.",
        items: [
          "Microsoft Entra ID",
          "Conditional Access",
          "MFA et méthodes d’authentification renforcées",
          "Privileged Identity Management (PIM)",
          "SSO et provisioning SCIM",
          "Identité hybride et Entra Connect",
        ],
      },
      {
        name: "Sécurité Microsoft 365",
        note: "Defender XDR, Exchange Online Protection et Microsoft Purview.",
        items: [
          "Defender for Endpoint",
          "Defender for Office 365",
          "Defender XDR et recherche de menaces avancée",
          "Exchange Online Protection",
          "Purview DLP et étiquettes de sensibilité",
          "Contrôles ISO 27001",
          "Secure Score et référentiels",
        ],
      },
      {
        name: "Cloud AWS",
        note: "Identité, réseau, sécurité des charges de travail et maîtrise des coûts.",
        items: [
          "AWS IAM et limites d’autorisations",
          "IAM Identity Center (SSO)",
          "VPC, groupes de sécurité et NACL",
          "EC2, S3 et Lambda",
          "KMS et Secrets Manager",
          "CloudTrail, Config et Security Hub",
        ],
      },
      {
        name: "Zero Trust et supervision",
        note: "Vérifier explicitement, appliquer le moindre privilège, supposer une compromission — et le prouver grâce à la télémétrie.",
        items: [
          "Architecture Zero Trust",
          "Accès en moindre privilège",
          "Segmentation réseau",
          "Microsoft Sentinel (SIEM/SOAR)",
          "KQL et Log Analytics",
          "Chasse aux menaces et réponse aux incidents",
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
    category: "Conception de systèmes",
    summary: "Trafic en périphérie, mise à l’échelle, données, messagerie et modèles de fiabilité",
    icon: "layers",
    subgroups: [
      {
        name: "Périphérie et trafic",
        note: "Acheminer les requêtes vers le bon service, en toute sécurité et à grande échelle.",
        items: [
          "Nginx : répartition de charge et proxy inverse",
          "Limitation du débit et des connexions",
          "Passerelle API et routage",
          "Terminaison TLS et HTTP/2",
          "CDN et mise en cache en périphérie",
          "WAF et protection DDoS",
        ],
      },
      {
        name: "Évolutivité et performance",
        note: "Monter en charge sans faire s’effondrer la base de données ni le réseau.",
        items: [
          "Mise à l’échelle horizontale et verticale",
          "Services sans état",
          "Mise en cache (Redis, CDN)",
          "Réplicas de lecture de la base de données",
          "Sharding et partitionnement",
          "Autoscaling et planification de la capacité",
        ],
      },
      {
        name: "Données et cohérence",
        note: "Choisir le bon modèle de cohérence et de transaction selon la charge de travail.",
        items: [
          "Théorème CAP et modèles de cohérence",
          "ACID vs BASE",
          "Clés d’idempotence",
          "Motif Saga",
          "Indexation et plans de requêtes",
          "Réplication et bascule",
        ],
      },
      {
        name: "Messagerie et asynchrone",
        note: "Découpler les services grâce aux files d’attente et aux événements.",
        items: [
          "Files de messages (SQS, RabbitMQ)",
          "Pub/sub (SNS, EventBridge)",
          "Architecture événementielle",
          "Files de lettres mortes et nouvelles tentatives",
          "Motif Outbox",
          "Streaming (Kafka)",
        ],
      },
      {
        name: "Fiabilité et opérations",
        note: "Concevoir pour la panne, puis démontrer que la conception tient.",
        items: [
          "Disjoncteurs",
          "Délais d’attente et nouvelles tentatives",
          "Observabilité (logs, métriques, traces)",
          "SLO et budgets d’erreurs",
          "Déploiements blue/green et canary",
          "Multi-AZ et reprise après sinistre",
        ],
      },
    ],
  },
  {
    category: "Web et développement",
    summary: "Développement full-stack, de l’interface à la persistance",
    icon: "code",
    subgroups: [
      {
        name: "Front-end",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js / WebGL"],
      },
      {
        name: "Back-end",
        items: ["Node.js", "REST APIs", "Authentification JWT personnalisée", "PHP & WordPress", "Flux d’authentification"],
      },
      {
        name: "Données",
        items: ["PostgreSQL", "MongoDB", "Cosmos DB", "Persistance localStorage", "SQL et modélisation des données"],
      },
    ],
  },
  {
    category: "Scripting et automatisation",
    summary: "Une administration reproductible plutôt que des clics manuels",
    icon: "terminal",
    subgroups: [
      {
        name: "Langages et API",
        items: ["PowerShell", "Microsoft Graph API", "Bash & Linux", "KQL"],
      },
      {
        name: "Automatisation",
        items: [
          "Provisioning en masse des appareils et utilisateurs",
          "Analyse des journaux et rapports",
          "Automatisation CI/CD",
        ],
      },
    ],
  },
  {
    category: "Opérations et service",
    summary: "Support entreprise, prestation de service et communication claire",
    icon: "support",
    subgroups: [
      {
        name: "Gestion des services",
        items: [
          "Gestion des incidents ITIL",
          "Escalade de niveau 2/3",
          "SLA et triage des tickets",
        ],
      },
      {
        name: "Plateformes et support",
        items: [
          "Centre d’administration Microsoft 365",
          "Administration d’Exchange Online",
          "Amadeus GDS",
          "Documentation technique et communication",
        ],
      },
    ],
  },
];

export const projects: En["projects"] = [
  {
    name: "Intune Log Collector",
    description:
      "CLI multiplateforme qui collecte les journaux des terminaux Microsoft Intune — Event Viewer, IME, diagnostics MDM, registre, profils et journald — puis génère un rapport de diagnostic des causes racines pour les problèmes de stratégie et de déploiement d’applications.",
    tags: ["Python", "Intune", "PowerShell", "Windows", "macOS", "Linux"],
    href: "https://github.com/Kngdmn34/intune-log-collector",
  },
  {
    name: "Cove",
    description:
      "Un espace de travail de tâches apaisant, centré sur le local — notez vos tâches avec des mots simples, voyez ce qui est à faire aujourd’hui et concentrez-vous sur une seule chose à la fois. Le mode invité fonctionne entièrement dans le navigateur ; la pile complète Next.js, Node.js et PostgreSQL est livrée avec Docker derrière Nginx.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Nginx", "AWS"],
    href: "https://cove-workspace.vercel.app/welcome",
    logo: "/projects/cove-logo.svg",
  },
];

export const recommendations: En["recommendations"] = [
  {
    name: "Raquel Carvalho",
    role: "Conseiller technique senior chez Microsoft",
    logo: "/logos/microsoft.svg",
    comment:
      "J’ai trouvé en lui quelqu’un d’avide d’apprendre, avec de solides compétences analytiques et de résolution de problèmes. Il a démontré une bonne compréhension de l’environnement Microsoft Azure et a su analyser et résoudre efficacement les défis techniques. Il a également montré qu’il savait bien travailler sous pression et s’adapter rapidement à de nouvelles situations.",
  },
  {
    name: "Zine Abidin Ajlal",
    role: "Cadre supérieur chez Qatar Airways",
    logo: "/logos/qatar-airways.svg",
    comment:
      "Anas travaillait avec Linux et Bash, ainsi qu’avec l’Amadeus CLI. Il cherchait toujours des raccourcis et des façons efficaces de trouver des solutions. Il avait une approche pragmatique de la résolution de problèmes et savait trouver rapidement des solutions efficaces.",
  },
];

export const experience: En["experience"] = [
  {
    role: "Ingénieur en sécurité cloud",
    org: "Polymorpho",
    period: "Feb 2026 — Aug 2026",
    summary:
      "J’ai piloté la sécurité de Microsoft 365 et du cloud, couvrant l’identité, les terminaux, les données et l’infrastructure — en concevant les contrôles Zero Trust, en les évaluant par rapport aux référentiels et en faisant passer de nouveaux outils de la recherche au déploiement.",
    areas: [
      {
        label: "Tenant",
        detail:
          "Centre d’administration Microsoft 365 : utilisateurs, licences, Exchange Online, SharePoint, Teams et stratégies à l’échelle du tenant, pour un tenant de moins de 500 utilisateurs.",
      },
      {
        label: "Identité",
        detail:
          "Entra ID : groupes, attribution de licences, SSPR, PIM et revues d’accès pour les arrivées, les mutations et les départs.",
      },
      {
        label: "Zero Trust",
        detail:
          "J’ai étudié et déployé le Zero Trust sur l’ensemble du tenant — Conditional Access, MFA, moindre privilège et Secure Score par rapport aux référentiels.",
      },
      {
        label: "Appareils",
        detail:
          "Intune et Autopilot : inscription, packaging Win32/MSI, déploiement par cercles (pilote → général), profils de conformité et de configuration sur jusqu’à 250 appareils.",
      },
      {
        label: "Sécurité",
        detail:
          "Defender for Endpoint et Office 365, Exchange Online Protection et triage des alertes.",
      },
      {
        label: "Données",
        detail:
          "Purview : étiquettes de sensibilité, DLP, rétention, risque interne, conformité des communications, audit et eDiscovery, en soutien aux contrôles ISO 27001.",
      },
      {
        label: "Cloud",
        detail:
          "Azure et AWS : VM, rôles IAM, stratégies, VPC et S3, machines hybrides sur Azure Arc, ainsi que les accès nécessaires à DevOps pour déployer.",
      },
    ],
  },
  {
    role: "Ingénieur support Azure MDM",
    org: "Microsoft",
    period: "Aug 2024 — Feb 2026",
    summary:
      "Responsable des escalades pour Microsoft Intune et la gestion des terminaux à l’échelle de l’entreprise — diagnostic des défaillances côté service, suivi des correctifs produit et accompagnement de chaque dossier depuis le premier signalement jusqu’à sa résolution.",
    areas: [
      {
        label: "Support",
        detail:
          "Responsable de niveau 2/3 pour les grands tenants entreprise, traitant 20–40 dossiers par semaine de bout en bout selon un flux de tickets basé sur ITIL.",
      },
      {
        label: "Triage",
        detail:
          "Diagnostic sur l’ensemble de la pile terminaux — Autopilot, co-gestion, MECM, Defender, Windows 365, Windows Update for Business, Graph API et PowerShell.",
      },
      {
        label: "Diagnostics",
        detail:
          "Utilisation de KQL sur la télémétrie backend d’Intune pour distinguer une mauvaise configuration du tenant d’un défaut côté service.",
      },
      {
        label: "Données",
        detail:
          "Reconstitution de l’état des appareils et des échecs de synchronisation à partir de Cosmos DB, réduisant le délai d’identification de la cause racine.",
      },
      {
        label: "Appareils",
        detail:
          "Parcs d’appareils professionnels et BYOD sous Windows, iOS, Android et macOS — Autopilot, Hybrid Join, inscription hybride et GPO, avec résolution des conflits GPO/Intune.",
      },
      {
        label: "Sécurité",
        detail:
          "Intégration des tenants entreprise à Defender for Endpoint et Entra ID, avec résolution des problèmes de stratégie, d’inscription et d’authentification.",
      },
      {
        label: "Escalade",
        detail:
          "Transmission des bogues confirmés à l’ingénierie avec preuves et étapes de reproduction, mobilisation de l’équipe responsable sur les dossiers transverses, puis restitution du correctif au client.",
      },
      {
        label: "Incidents",
        detail:
          "Gestion en autonomie des appels clients de gravité A — explication du problème, collecte des détails, discussion des options et mise à disposition d’un contournement dans un délai de 1–2 jours.",
      },
      {
        label: "Notes de dossier",
        detail:
          "Tenue d’un dossier complet du premier signalement à la résolution — symptômes, diagnostics, actions et résultat.",
      },
    ],
  },
  {
    role: "Développeur web",
    org: "Veyoune",
    period: "Feb 2024 — Jul 2024",
    summary:
      "J’ai développé des applications web destinées aux clients en Next.js et Node.js et participé avec l’équipe aux choix de conception et de sécurité qui les sous-tendent.",
    areas: [
      {
        label: "Front-end",
        detail:
          "Next.js, React et TypeScript, y compris des expériences 3D interactives avec Three.js et WebGL.",
      },
      {
        label: "Back-end",
        detail:
          "Services et API Node.js, ainsi que des thèmes et plugins WordPress et PHP pour des sites pilotés par un CMS.",
      },
      {
        label: "Conception",
        detail:
          "Application des fondamentaux de la conception système avec l’équipe — flux de données et structure des composants — avant le développement.",
      },
      {
        label: "Sécurité",
        detail:
          "Mise en œuvre des décisions de sécurité prises avec l’équipe : validation des entrées, gestion des sessions et protection des données clients.",
      },
    ],
  },
  {
    role: "Agent de support client — Amadeus GDS",
    org: "Qatar Airways",
    period: "Aug 2022 — Apr 2023",
    summary:
      "Gestion des réservations Qatar Airways sur Amadeus de bout en bout — PNR, billetterie, remboursements et contacts clients — tout en surveillant la santé du système.",
    areas: [
      {
        label: "PNR",
        detail:
          "Gestion des dossiers passagers dans Amadeus — réservations, billetterie, remboursements, réémissions et modifications d’itinéraire.",
      },
      {
        label: "Client",
        detail:
          "Contacts multilingues à fort volume traités avec une écoute active ; respect constant des KPI de qualité, de durée de traitement et de résolution au premier contact.",
      },
      {
        label: "Systèmes",
        detail:
          "Surveillance de l’état des files et du système à chaque service, en collaborant avec les ingénieurs back-office lors d’un incident critique.",
      },
      {
        label: "Scripts",
        detail:
          "Écriture de scripts bash Linux pour automatiser les tâches back-office répétitives et réduire les traitements manuels.",
      },
    ],
  },
];
