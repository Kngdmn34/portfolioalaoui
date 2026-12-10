export type BlogPost = {
  slug: string;
  title: string;
  /** Display date, preformatted so server and client render identically. */
  date: string;
  /** ISO date for the <time> element. */
  dateTime: string;
  topic: string;
  readingTime: string;
  paragraphs: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "passkey-recovery",
    title: "Passkeys won. The recovery flow is the real test.",
    date: "Nov 18, 2026",
    dateTime: "2026-11-18",
    topic: "Identity",
    readingTime: "2 min",
    paragraphs: [
      "The passkey argument is basically over. Every major platform supports them, the browser prompts are decent now, and I have stopped hearing \"but what about my password manager\" from anyone under forty. Good. Passwords were a bad authentication primitive that we kept alive with policy and hope.",
      "What I keep seeing in real deployments is that teams treat passkeys as the finish line. They are not. The login got easier; the recovery path is still email, a help desk ticket, and whoever answers first. That is the part attackers will aim at now. If someone can reset their way into an account, the shiny phishing-resistant credential did not save you.",
      "So when I help roll these out, I ask two questions before anything else: how does a user get back in when they lose the device, and who can approve that? If the answer involves a shared mailbox and a verbal confirmation, you have moved the weak point, not removed it. Passkeys are great. Recovery is the actual project.",
    ],
  },
  {
    slug: "ai-agent-scopes",
    title: "Your AI agent doesn't need your whole inbox",
    date: "Oct 29, 2026",
    dateTime: "2026-10-29",
    topic: "Security",
    readingTime: "2 min",
    paragraphs: [
      "Every SaaS product now has an \"AI assistant\" with a list of OAuth scopes longer than my arm. Read your mail, edit your calendar, see your files, improve your workflow. Usually you click allow because the meeting starts in two minutes.",
      "I am not against the tools. I use a couple. But an agent with standing access to an inbox is a privileged account with a friendly face, and most tenants do not treat it that way. No owner, and no review date. Nobody knows what it can reach six months later. We spent a decade learning to scope service accounts and then handed the same keys to something with a chat UI.",
      "The fix is boring and it works: give the agent its own identity, the narrowest scope that still does the job, and a date when someone has to look at it again. If a human would not get that access permanently, the assistant should not either.",
    ],
  },
  {
    slug: "on-device-ai",
    title: "On-device AI is the upgrade nobody advertises",
    date: "Oct 06, 2026",
    dateTime: "2026-10-06",
    topic: "Devices",
    readingTime: "2 min",
    paragraphs: [
      "Phone makers keep announcing AI features with names that sound like weather systems, and the demos are always a voice note turning into a list. Fine. The interesting part is where it runs. When the model is on the device, your audio does not take a trip to a data center, the answer comes back instantly, and airplane mode stops being a downgrade.",
      "I noticed this first with photo search, of all things. Typing \"receipt from the hotel\" and getting the right shot while offline felt less like magic and more like the phone finally using the hardware it has been carrying around. That is the version of AI I want more of: a feature that works offline and does not ask for an account.",
      "The trade-off is that nobody can audit a model baked into a handset, and \"it stays on your phone\" is a promise, not a proof. Still, I will take a local feature I can test over a cloud one I have to trust.",
    ],
  },
  {
    slug: "cloud-bill-security",
    title: "The cloud bill is a security dashboard",
    date: "Sep 14, 2026",
    dateTime: "2026-09-14",
    topic: "Cloud",
    readingTime: "2 min",
    paragraphs: [
      "Cloud spend and cloud security are usually two different meetings. That is a mistake. The permissions that let a team spin up whatever they want are the same permissions that let a compromised key run up a bill overnight, or quietly copy data somewhere nobody is watching.",
      "I have watched a single unused test account with admin rights sit in an environment for months. It cost almost nothing, which is exactly why no one looked at it. The expensive incidents get attention. The cheap, over-privileged ones are the ones that get you.",
      "Cost reviews are a decent proxy for access reviews. If a resource has no owner and no bill anyone recognizes, it probably should not have credentials either. Shut it down and see who complains. That is your inventory, and it is more honest than the one in the spreadsheet.",
    ],
  },
];
