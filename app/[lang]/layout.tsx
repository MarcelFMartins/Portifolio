import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { htmlLang, isLocale, localePath, locales, ogLocale, type Locale } from "@/lib/i18n/config";
import { profile, site } from "@/lib/content/profile";
import "../globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  const url = `${site.url}${localePath(lang) === "/" ? "" : localePath(lang)}`;

  return {
    metadataBase: new URL(site.url),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: profile.shortName,
    authors: [{ name: profile.name, url: site.url }],
    creator: profile.name,
    keywords: [
      "Marcel Martins",
      "Marcel Ferreira Martins",
      "AI-First Developer",
      "Desenvolvedor de Soluções Digitais",
      "Full Stack",
      "Prompt Engineering",
      "Next.js",
      "Automação",
      "n8n",
      "MCP",
      "União da Vitória",
    ],
    alternates: {
      canonical: url,
      languages: { "pt-BR": `${site.url}/`, en: `${site.url}/en`, "x-default": `${site.url}/` },
    },
    openGraph: {
      type: "profile",
      url,
      siteName: profile.shortName,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[lang],
      alternateLocale: [ogLocale[lang === "pt" ? "en" : "pt"]],
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${profile.shortName} — AI-First Developer` }],
      firstName: "Marcel",
      lastName: "Ferreira Martins",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [site.ogImage],
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#151515",
  colorScheme: "dark",
};

function personJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: `${profile.role[lang]} · ${profile.positioning}`,
    url: site.url,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "União da Vitória", addressRegion: "PR", addressCountry: "BR" },
    sameAs: [profile.github.url, profile.linkedin.url],
    knowsAbout: ["AI-Driven Development", "Prompt Engineering", "Full Stack Development", "Process Automation", "Next.js", "Node.js", "n8n", "Model Context Protocol"],
    knowsLanguage: ["pt-BR", "en"],
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]} suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* Motion tier is decided before first paint so CSS can adapt without flashing. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement,n=navigator,c=n.connection||{};var r=matchMedia('(prefers-reduced-motion: reduce)').matches;var lite=c.saveData||/(^|-)2g|3g/.test(c.effectiveType||'')||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4&&matchMedia('(pointer: coarse)').matches);d.dataset.motion=r?'off':lite?'lite':'full'}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
