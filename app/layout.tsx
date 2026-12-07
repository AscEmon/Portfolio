import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { links, profile } from "@/lib/content"
import "./globals.css"

const SITE_URL = "https://ascemon.github.io/Portfolio"
const TITLE = `${profile.name} — ${profile.headline}: ${profile.focus}`
const DESCRIPTION =
  "Senior Software Engineer: software engineering for AI, mobile security, CI/CD and on-device LLM security. Security-first Flutter systems for banking; open-source CI Doctor and FlutterShip."

export const metadata: Metadata = {
  metadataBase: new URL("https://ascemon.github.io"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: links.photo, alt: profile.name }],
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
}

// Structured data for search engines and recruiter tooling. No phone or email on purpose.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  worksFor: { "@type": "Organization", name: "SSL Wireless" },
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  knowsAbout: [
    "Software engineering for AI",
    "Empirical software engineering",
    "Mining software repositories",
    "Mobile security",
    "Flutter",
    "Backend development (Node.js)",
    "CI/CD",
    "On-device LLM security",
    "NLP",
    "AI agents",
  ],
  sameAs: [links.github, links.linkedin, links.medium, links.orcid, links.scholar],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
