import type { Metadata } from "next";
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
    "https://arjun-reddy-banda-portfolio.bandaa308232.chatgpt.site"
  ),
  title: "Arjun Reddy Banda — Full-Stack Developer",
  description:
    "Interactive portfolio of Arjun Reddy Banda, a Richmond-based full-stack developer building web products, AI agents, APIs, automation, and data systems.",
  authors: [{ name: "Arjun Reddy Banda" }],
  openGraph: {
    title: "I turn ambitious ideas into reliable web products.",
    description:
      "Arjun Reddy Banda — Full-Stack Developer · AI-Assisted Development",
    type: "website",
    images: [
      {
        url: "/og.png",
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
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
        {children}
      </body>
    </html>
  );
}
