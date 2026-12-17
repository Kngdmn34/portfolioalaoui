import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { PostHogProvider } from "@/components/PostHogProvider";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = "https://alaouianass.netlify.app";
const siteTitle = "Anass Harma Alaoui — Cloud Security Engineer";
const siteDescription =
  "Portfolio of Anass Harma Alaoui, Cloud Security Engineer focused on Microsoft 365, Intune, Entra ID, Zero Trust, and AWS security.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s — Anass Harma Alaoui" },
  description: siteDescription,
  applicationName: "Anass Harma Alaoui Portfolio",
  authors: [{ name: "Anass Harma Alaoui", url: siteUrl }],
  creator: "Anass Harma Alaoui",
  category: "technology",
  keywords: [
    "Anass Harma Alaoui",
    "Cloud Security Engineer",
    "Microsoft Intune",
    "Entra ID",
    "Zero Trust",
    "AWS IAM",
    "Microsoft 365 security",
    "Full-Stack Developer",
    "Morocco",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Anass Harma Alaoui",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: "Anass Harma Alaoui — Cloud Security Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og.png`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0c11",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      // The inline script below adds the theme class before hydration.
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          // Netlify inserts an HTML comment as the first head child. React
          // hydrates the document root and treats that extra node as a
          // mismatch, which aborts hydration on production. Remove it before
          // any client chunk loads; this script is part of our own tree, so
          // React expects to find it here.
          dangerouslySetInnerHTML={{
            __html: `(function(){var n=document.head.firstChild;while(n){if(n.nodeType===8&&n.nodeValue&&n.nodeValue.indexOf('hosted on Netlify')!==-1){n.parentNode.removeChild(n);break;}n=n.nextSibling;}})();`,
          }}
        />
        <script
          // Sets the theme class before first paint so there's no flash of
          // the wrong theme. Reads a saved choice, falling back to the
          // system preference.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light')document.documentElement.classList.add('light');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Anass Harma Alaoui",
              url: siteUrl,
              jobTitle: "Cloud Security Engineer",
              description: siteDescription,
              email: "mailto:anassdrake@gmail.com",
              sameAs: [
                "https://github.com/kngdmn34",
                "https://linkedin.com/in/harmaalaouianass",
              ],
              knowsAbout: [
                "Microsoft 365",
                "Microsoft Intune",
                "Microsoft Entra ID",
                "Zero Trust",
                "AWS Security",
              ],
            }),
          }}
        />
      </head>
      <body>
        <PostHogProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
