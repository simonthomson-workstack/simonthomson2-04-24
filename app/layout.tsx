import type { Metadata } from "next";
import Script from "next/script";
import { Open_Sans, DM_Sans, DM_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";
import IntercomFloatingButton from "@/components/IntercomFloatingButton";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://everperform.com"),
  title: {
    default: "Everperform | AI Workforce Intelligence",
    template: "%s | Everperform",
  },
  description:
    "Unite performance, wellbeing and compliance data into one AI platform. Build trust and drive productivity.",
  keywords: [
    "performance intelligence",
    "wellbeing analytics",
    "psychosocial risk management",
    "AI performance platform",
    "employee engagement",
    "compliance intelligence",
    "workforce analytics",
    "HR technology",
  ],
  authors: [{ name: "Everperform" }],
  openGraph: {
    type: "website",
    title: "Everperform | AI Workforce Intelligence",
    description:
      "The AI platform uniting Performance, Wellbeing and Compliance. Transform complex human data into adaptive, actionable intelligence.",
    siteName: "Everperform",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Everperform | AI Workforce Intelligence",
    description:
      "AI-driven platform connecting wellbeing, performance and compliance data to guide every team, every day.",
  },
  icons: {
    icon: "/favicon.png",
  },
  alternates: {
    canonical: "https://everperform.com",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Everperform",
  description:
    "AI-driven performance, wellbeing, and compliance intelligence platform",
  url: "https://everperform.com",
  foundingDate: "2020",
  industry: "Human Resources Technology",
  areaServed: "Worldwide",
  sameAs: [
    "https://linkedin.com/company/everperform",
    "https://twitter.com/everperform",
  ],
  offers: {
    "@type": "SoftwareApplication",
    name: "Everperform Platform",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web-based",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Everperform",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web-based",
  description:
    "AI workforce intelligence platform uniting performance, wellbeing and compliance data.",
  url: "https://everperform.com",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "AUD",
    lowPrice: "0",
    offerCount: "3",
    url: "https://everperform.com/pricing",
  },
  featureList: [
    "EP Score unified metric",
    "Psychosocial risk management",
    "WHS compliance automation",
    "AI-powered predictive analytics",
    "Real-time dashboards",
    "Board-ready reporting",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html
      lang="en"
      className={`${openSans.variable} ${dmSans.variable} ${dmMono.variable} ${inter.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <Toaster />
          {children}
          {process.env.NEXT_PUBLIC_INTERCOM_APP_ID && <IntercomFloatingButton />}
        </Providers>

        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-config" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaMeasurementId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
