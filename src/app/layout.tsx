import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import BackToTop from "@/components/layout/BackToTop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const siteUrl = "https://mannaone.vercel.app";
const siteName = "MANNA ONE";
const siteTitle = "MANNA ONE | Digital Systems and Solutions";
const siteDescription =
  "Ideas. Engineered. Delivered. MANNA ONE designs and builds websites, church and ministry platforms, AI assistants, business systems, marketplaces and creative digital solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  verification: {
  google: "LmhufxVxjTek9reozGWVOtcRJs3XBFeVpxSilUQpTOk",
},

  title: {
    default: siteTitle,
    template: "%s | MANNA ONE",
  },
  description: siteDescription,
  applicationName: siteName,
  category: "Technology and Digital Solutions",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1920,
        height: 1080,
        alt: "MANNA ONE — Digital Systems and Solutions. Ideas. Engineered. Delivered.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "MANNA ONE",
      url: siteUrl,
      description: siteDescription,
      slogan: "Ideas. Engineered. Delivered.",
      logo: `${siteUrl}/images/manna-one-logo.webp`,
      image: `${siteUrl}/opengraph-image.png`,
      email: "mannaone.digital@gmail.com",
      telephone: "+254117373317",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Business enquiries",
        telephone: "+254117373317",
        email: "mannaone.digital@gmail.com",
      },
      knowsAbout: [
        "Website development",
        "Church and ministry digital platforms",
        "Artificial intelligence assistants and automation",
        "Business management systems",
        "Online marketplaces and custom platforms",
        "Digital product design and engineering",
        "Creative design and branding",
        "Digital and administrative assistance",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "MANNA ONE",
      url: siteUrl,
      description: siteDescription,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-KE",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#technology-digital-ai-solutions`,
      name: "Technology, Digital Systems and AI Solutions",
      serviceType: "Technology, digital systems and artificial intelligence solutions",
      description:
        "Website development, church and ministry platforms, AI assistants and automation, business management systems, marketplaces, and digital product engineering.",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#creative-branding`,
      name: "Creative and Branding",
      serviceType: "Creative design and branding",
      description:
        "Logo design, brand identity, posters, business cards, invitations, flyers, brochures and social media graphics.",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#digital-administrative-assistance`,
      name: "Digital and Administrative Assistance",
      serviceType: "Digital and administrative assistance",
      description:
        "Document preparation and formatting, PDF services, digital forms, online registrations and selected government or institutional online-process assistance.",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

const structuredDataScript = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataScript }}
        />
        <Navbar />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
