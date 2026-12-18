
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://akuma-portfolio-suite.vercel.app"),
  title: {
    default: "Akuma Iro Kalu | Medicine, Technology & Innovation",
    template: "%s | Akuma Iro Kalu",
  },

  description:
    "The professional portfolio of Akuma Iro Kalu, a medical student exploring software engineering, cybersecurity, healthcare technology, and research.",

  keywords: [
    "Akuma Iro Kalu",
    "Medical Student",
    "Medicine and Technology",
    "Software Engineering",
    "Cybersecurity",
    "Healthcare Technology",
    "Medical Research",
    "Nigeria",
  ],

  authors: [{ name: "Akuma Iro Kalu" }],

  creator: "Akuma Iro Kalu",

  applicationName: "Akuma Iro Kalu Portfolio",

  openGraph: {
    title: "Akuma Iro Kalu | Medicine, Technology & Innovation",
    description:
      "Exploring the intersection of medicine, software engineering, cybersecurity, and research.",
    type: "website",
    locale: "en_NG",
    siteName: "Akuma Iro Kalu",
  },

  twitter: {
    card: "summary_large_image",
    title: "Akuma Iro Kalu | Medicine, Technology & Innovation",
    description:
      "Medical student exploring medicine, software engineering, cybersecurity, and research.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

