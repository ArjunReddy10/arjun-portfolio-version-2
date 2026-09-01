import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://arjunreddy10.github.io"
  ),
  title: "Arjun Reddy Banda — Full-Stack Engineer & AI Builder",
  description:
    "Explore the interactive portfolio of Arjun Reddy Banda, a Richmond-based full-stack engineer building 3D web products, AI research tools, APIs, automation, and data systems.",
  authors: [{ name: "Arjun Reddy Banda" }],
  creator: "Arjun Reddy Banda",
  category: "technology",
  keywords: ["Arjun Reddy Banda", "full-stack engineer", "AI developer", "React", "Next.js", "Three.js", "FastAPI", "Richmond developer"],
  alternates: {
    canonical: "/arjun-portfolio-version-2/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "I turn ambitious ideas into reliable web products.",
    description:
      "Arjun Reddy Banda — Full-Stack Developer · AI-Assisted Development",
    type: "website",
    url: "/arjun-portfolio-version-2/",
    siteName: "Arjun Reddy Banda — Portfolio",
    images: [
      {
        url: "/arjun-portfolio-version-2/og.png",
        width: 1200,
        height: 630,
        alt: "Arjun Reddy Banda — full-stack developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "I turn ambitious ideas into reliable web products.",
    description:
      "Arjun Reddy Banda — Full-Stack Developer · AI-Assisted Development",
    images: ["/arjun-portfolio-version-2/og.png"],
  },
  icons: {
    icon: "/arjun-portfolio-version-2/favicon.svg",
    shortcut: "/arjun-portfolio-version-2/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efff",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arjun Reddy Banda",
  url: "https://arjunreddy10.github.io/arjun-portfolio-version-2/",
  email: "mailto:arjunreddybanda08@gmail.com",
  telephone: "+1-804-616-0452",
  jobTitle: "Full-Stack Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Richmond",
    addressRegion: "VA",
    addressCountry: "US",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Virginia Commonwealth University" },
    { "@type": "CollegeOrUniversity", name: "Kakatiya University" },
  ],
  sameAs: ["https://github.com/ArjunReddy10"],
  knowsAbout: ["React", "Next.js", "Three.js", "AI agents", "FastAPI", "PostgreSQL", "Research automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
