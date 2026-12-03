import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fardannurhidayat.my.id"),
  title: {
    template: "%s | Fardan Nurhidayat",
    default: "Fardan Nurhidayat — Full Stack Developer",
  },
  description:
    "Full Stack Developer with 1+ year of experience building web and mobile apps with Next.js, React, Laravel, Flutter, and Go. Currently designing REST APIs in Go and cross-platform Flutter apps using clean architecture, with CI/CD pipelines on Docker and Google Cloud Platform.",
  keywords: [
    "Fardan Nurhidayat",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Laravel",
    "Flutter",
    "Go",
    "PHP",
    "Node.js",
    "Portfolio",
    "Indonesia",
  ],
  authors: [{ name: "Fardan Nurhidayat", url: "https://fardannurhidayat.netlify.app/" }],
  creator: "Fardan Nurhidayat",
  publisher: "Fardan Nurhidayat",
  robots: "index, follow",
  openGraph: {
    title: "Fardan Nurhidayat — Full Stack Developer",
    description:
      "Full Stack Developer with 1+ year of experience building web and mobile apps with Next.js, React, Laravel, Flutter, and Go.",
    url: "https://fardannurhidayat.netlify.app/",
    siteName: "Fardan Nurhidayat",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fardan Nurhidayat — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fardan Nurhidayat — Full Stack Developer",
    description:
      "Full Stack Developer with 1+ year of experience building web and mobile apps.",
    images: ["/og-image.jpg"],
    creator: "@fardannurhidayat",
  },
  alternates: {
    canonical: "https://fardannurhidayat.netlify.app/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <html lang="id" className={inter.className}>
        <body>{children}</body>
      </html>
    </ThemeProvider>
  );
}
