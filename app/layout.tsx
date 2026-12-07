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
  "Senior Software Engineer building security-first mobile systems for banking and fintech, CI/CD automation, and research on LLMs and on-device ML security. Flutter, Python, Android and iOS."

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
  knowsAbout: ["Mobile security", "Flutter", "CI/CD", "Mining software repositories", "On-device LLM security", "AI agents"],
  sameAs: [links.github, links.linkedin, links.medium, links.orcid],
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
