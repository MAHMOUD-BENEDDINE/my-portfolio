import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const SITE_URL = "https://my-portfolio-omega-terracotta-api8pfmmrv.vercel.app";
const SITE_TITLE = "Mahmoud Beneddine | Computer Science Student";
const SITE_DESCRIPTION =
  "Portfolio of Mahmoud Beneddine, a Computer Science Engineering student at Université Moulay Tahar de Saïda, focused on algorithms, backend foundations, Artificial Intelligence, and software engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Mahmoud Beneddine"
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Mahmoud Beneddine",
    "Computer Science Student",
    "Software Developer",
    "Backend Developer",
    "Java Developer",
    "Systems Programming",
    "Operating Systems",
    "Université Moulay Tahar de Saïda",
    "Computer Science Student",
    "Computer Science Engineering Student"
  ],
  authors: [{ name: "Mahmoud Beneddine", url: SITE_URL }],
  creator: "Mahmoud Beneddine",
  alternates: {
    canonical: SITE_URL
  },
  icons: {
    icon: "/stained-glass-mark.svg",
    shortcut: "/stained-glass-mark.svg",
    apple: "/apple-touch-icon.png"
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Mahmoud Beneddine — Computer Science Student",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mahmoud Beneddine — Computer Science Student portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@mahmoud_beneddine"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mahmoud Beneddine",
    jobTitle: "Computer Science Student",
    url: SITE_URL,
    sameAs: [
      "https://github.com/MAHMOUD-BENEDDINE",
      "https://www.linkedin.com/in/mahmoud-beneddine-64b078323/"
    ],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Université Moulay Tahar de Saïda"
    },
    knowsAbout: [
      "Computer Science Engineering",
      "Backend Architecture",
      "Java",
      "Operating Systems",
      "Computer Networks",
      "Data Structures and Algorithms",
      "Relational Databases"
    ]
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-slate-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
