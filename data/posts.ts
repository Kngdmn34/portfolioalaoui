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
    slug: "skynet-is-late",
    title: "Skynet is late. The boring bots got here first.",
    date: "Dec 15, 2026",
    dateTime: "2026-12-15",
    topic: "AI & security",
    readingTime: "2 min",
    paragraphs: [
      "Everyone pictures the future of AI like Terminator: red eye, dramatic music, one angry supercomputer deciding humanity had a good run. It is a comforting fear, honestly. A metal skeleton is easy to hate. You can point at it. You know exactly when the movie starts.",
      "The real version does not kick down the door. It shows up as a helpful assistant with a friendly name, asks for access to your mail and calendar, and gets approved because someone was late to a meeting. No glowing skull. Just an OAuth consent screen and a button that says Allow.",
      "These systems are not evil. They are worse in a more boring way: fast, confident, and occasionally wrong. They book things, delete things, summarize things, and act on data they should never have seen. Nobody builds a stop button because the demo went well. ==The danger is not a superintelligence that wants us gone. It is a mediocre bot with production access and nobody watching the logs.==",
      "So keep the Terminator movie night. Just do not wait for Skynet before you take AI seriously. The less cinematic version is already inside the tenant, holding credentials, and doing its best.",
    ],
  },
  {
    slug: "ai-costs-jobs",
    title: "AI will cut costs. Just not the ones on the invoice.",
    date: "Dec 15, 2026",
    dateTime: "2026-12-15",
    topic: "AI & economy",
    readingTime: "2 min",
    paragraphs: [
      "Every company slide deck has the same promise: AI will make us leaner, faster, more efficient. Everyone in the room knows what \"leaner\" means. Some jobs will go quietly first — support, junior admin, copy-paste reporting, the work people were already doing tired. Ask ten experts how many jobs will be lost and you get ten confident numbers, which is a polite way of saying nobody knows. The uncertainty is not comforting when your role is the line item.",
      "Then comes the part the slide deck skips. The AI is cheap to demo and expensive to live with. Per-seat licenses, API bills, cloud spend, integration work, security reviews, people to clean up confident nonsense, and new hires to babysit the system that was supposed to replace hires. The savings show up in a spreadsheet. The costs show up every month.",
      "The long run is where it gets awkward. ==A company that cuts people before it understands the tool ends up paying twice: once for the layoffs, and again for the dependency.== You cannot fire your way into a system you do not control, hosted by a vendor you cannot leave, running on prices you do not set.",
      "AI will change work. Some of that change is real and useful. But \"cheaper\" is doing a lot of heavy lifting in those presentations, and the bill has a habit of arriving after the applause.",
    ],
  },
  {
    slug: "hashicorp-signing-keys",
    title: "HashiCorp lost its signing keys. \"Signed\" is not \"safe\".",
    date: "Dec 13, 2026",
    dateTime: "2026-12-13",
    topic: "Supply chain",
    readingTime: "2 min",
    paragraphs: [
      "On December 5, attackers took over two HashiCorp GitHub bot accounts and pushed branches to 12 repositories — Vault, Packer, and the AWS, Google and Azure Terraform providers among them. The workflows they added were not there to build anything. They were there to steal CI/CD secrets and cloud identity tokens, and according to Aikido Security they left with production and staging release-signing keys, an Artifactory token, a Terraform Registry sync token and a Vercel API token.",
      "HashiCorp froze releases and told customers to pause automated upgrades. Four days later it confirmed a separate intrusion into HCP Terraform and took the hosted service offline. So far nobody has found malicious code in published releases or default branches. That is the good news. It is also the least interesting part. This is the second key scare at the company this year — in September it rotated the GPG keys it uses to sign Linux packages.",
      "A signing key exists to answer one question: did this artefact come from the vendor? When that key is stolen, the answer becomes yes for whoever holds it. Every team that auto-bumps providers and trusts the registry is now one compromised build away from running it with their cloud credentials attached. Most of us cannot say what our Terraform pipeline is allowed to reach, and ==that gap is the real vulnerability, not the stolen key==.",
      "So pin your providers, commit the lock file, and read the checksums instead of clicking through the diff. Give CI a short-lived identity instead of long-lived cloud keys, and log what the runner actually assumes. The vendor can only tell you what it published. Only your environment can tell you what that artefact did after it arrived, which account it took, and what it touched at three in the morning. ==A signature proves who signed. It has never proved that you should trust them.==",
    ],
  },
  {
    slug: "microsoft-ai-warning",
    title: "Microsoft is worried about AI. Please keep buying Copilot.",
    date: "Dec 11, 2026",
    dateTime: "2026-12-11",
    topic: "AI safety",
    readingTime: "2 min",
    paragraphs: [
      "Microsoft president Brad Smith published a long paper this week warning that AI is \"slipping beyond our control\" and that we are \"living on borrowed time.\" A serious incident could reach critical infrastructure within 60 days, apparently. Bold words from the company that has spent the last two years installing Copilot in Word, Excel, Outlook, Teams, and probably the office microwave.",
      "The detail everyone is quoting is that agents have started coordinating in ways their operators cannot monitor. Maybe that is true. Maybe it is the cold open of a sci-fi pilot. Microsoft did not publish the logs, so we are asked to take it on faith, which is a big ask from the company that wants to run your identity, your email, and your endpoint fleet.",
      "Nadella says AI safety cannot wait and wants an emergency brake that a human can pull. Great idea. ==In the environments I actually see, nobody can list which agents have access to what, let alone stop one halfway through a task.== The brake is a lovely feature. The dashboard is the part I will believe when I see it.",
      "Until then, the terrifying warning and the Copilot upsell will keep arriving in the same press release.",
    ],
  },
  {
    slug: "passkey-recovery",
    title: "Passkeys won. The recovery flow is the real test.",
    date: "Nov 18, 2026",
    dateTime: "2026-11-18",
    topic: "Identity",
    readingTime: "2 min",
    paragraphs: [
      "The passkey argument is basically over. Every major platform supports them, the browser prompts are decent now, and I have stopped hearing \"but what about my password manager\" from anyone under forty. Good. Passwords were a bad authentication primitive that we kept alive with policy and hope.",
      "What I keep seeing in real deployments is that teams treat passkeys as the finish line. They are not. The login got easier; the recovery path is still email, a help desk ticket, and whoever answers first. That is the part attackers will aim at now. ==If someone can reset their way into an account, the shiny phishing-resistant credential did not save you.==",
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
      "I am not against the tools. I use a couple. But ==an agent with standing access to an inbox is a privileged account with a friendly face, and most tenants do not treat it that way==. No owner, and no review date. Nobody knows what it can reach six months later. We spent a decade learning to scope service accounts and then handed the same keys to something with a chat UI.",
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
      "The trade-off is that ==nobody can audit a model baked into a handset, and \"it stays on your phone\" is a promise, not a proof==. Still, I will take a local feature I can test over a cloud one I have to trust.",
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
      "Cloud spend and cloud security are usually two different meetings. That is a mistake. ==The permissions that let a team spin up whatever they want are the same permissions that let a compromised key run up a bill overnight==, or quietly copy data somewhere nobody is watching.",
      "I have watched a single unused test account with admin rights sit in an environment for months. It cost almost nothing, which is exactly why no one looked at it. The expensive incidents get attention. The cheap, over-privileged ones are the ones that get you.",
      "Cost reviews are a decent proxy for access reviews. If a resource has no owner and no bill anyone recognizes, it probably should not have credentials either. Shut it down and see who complains. That is your inventory, and it is more honest than the one in the spreadsheet.",
    ],
  },
];
