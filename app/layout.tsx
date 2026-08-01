import type { Metadata, Viewport } from "next";
import { fontSans, fontSerif, fontScript } from "@/lib/fonts";
import { site, absoluteUrl } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.blogUrl),
  title: {
    default: `Bela Blog — Party Ideas, Face Painting Tips & Balloon Fun`,
    template: `%s · Bela Face Painting Blog`,
  },
  description:
    "Party planning tips, face painting inspiration, and balloon-twisting ideas from Bela — Vancouver & Lower Mainland's favourite kids' party entertainers.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.brandUrl }],
  keywords: [
    "face painting Vancouver",
    "balloon twisting Surrey",
    "kids party ideas",
    "Vancouver party entertainer",
    "birthday party face painter BC",
    "Bela Face Painting blog",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: site.blogUrl,
    siteName: `${site.name} — Blog`,
    title: `Bela Blog — Party Ideas & Face Painting Tips`,
    description:
      "Party planning tips, face painting inspiration, and balloon-twisting ideas from the Lower Mainland's favourite kids' party entertainers.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Bela Blog — Party Ideas & Face Painting Tips`,
    description: site.tagline,
  },
  alternates: {
    canonical: site.blogUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  other: {
    "theme-color": "#FFDEAD",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFDEAD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    image: absoluteUrl("/og-default.png"),
    url: site.brandUrl,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surrey",
      addressRegion: "BC",
      addressCountry: "CA",
    },
    areaServed: site.serviceArea,
    priceRange: "$$",
    sameAs: [site.socials.facebook, site.socials.instagram, site.socials.youtube],
  };

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontSerif.variable} ${fontScript.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-[var(--color-cream)]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
