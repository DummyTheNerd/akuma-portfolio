
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Akuma Iro Kalu | Medical Student & Technology Enthusiast",
    template: "%s | Akuma Iro Kalu",
  },
  description:
    "The professional portfolio of Akuma Iro Kalu, exploring medicine, software engineering, cybersecurity, research, and technology.",
  keywords: [
    "Akuma Iro Kalu",
    "Medical Student",
    "Software Engineering",
    "Cybersecurity",
    "Healthcare Technology",
    "Research",
  ],
  authors: [{ name: "Akuma Iro Kalu" }],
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

