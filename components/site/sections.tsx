import type { ReactNode } from "react"
import Image from "next/image"
import { Calendar, Download, ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { apps, packages, type AppEntry } from "@/lib/apps"
import { featuredCertifications, moreCertifications, type Certification } from "@/lib/certifications"
import {
  education,
  experiences,
  featured,
  leadership,
  links,
  profile,
  research,
  researchInterests,
  skills,
  stats,
  tracks,
} from "@/lib/content"

function Section({
  id,
  title,
  intro,
  muted = false,
  children,
}: {
  id: string
  title: string
  intro?: string
  muted?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-16 ${muted ? "bg-muted/30" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-3xl font-bold">{title}</h2>
        {intro && <p className="mb-10 max-w-3xl text-lg text-muted-foreground">{intro}</p>}
        {!intro && <div className="mb-10" />}
        {children}
      </div>
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ExternalLinkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button variant="outline" size="sm" asChild>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <ExternalLink className="mr-2 h-3 w-3" />
        {children}
      </a>
    </Button>
  )
}

export function Hero() {
  return (
    <section id="top" className="px-4 pb-12 pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[auto_1fr]">
        <Image
          src={links.photo}
          alt={`${profile.name}`}
          width={176}
          height={176}
          priority
          unoptimized
          className="h-44 w-44 rounded-full border-4 border-primary/20 object-cover shadow-xl"
        />
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">{profile.focus}</p>
          <h1 className="mb-3 text-4xl font-bold md:text-6xl">{profile.name}</h1>
          <p className="mb-1 text-xl text-muted-foreground md:text-2xl">{profile.headline}</p>
          <p className="mb-6 flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" aria-hidden />
            {profile.roleLine}
          </p>
          <p className="mb-6 max-w-3xl text-lg leading-relaxed">{profile.summary}</p>

          <div className="mb-6 flex flex-wrap gap-2" aria-label="Open to">
            <span className="mr-1 self-center text-sm text-muted-foreground">Open to:</span>
            {profile.openTo.map((item) => (
              <Badge key={item} variant="outline">
                {item}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={links.resume} download="Abu_Sayed_Chowdhury_Resume.pdf">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={links.email}>
                <Mail className="mr-2 h-4 w-4" />
                Email
              </a>
            </Button>
          </div>
        </div>
      </div>

      <dl className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6 text-center">
              <dd className="text-3xl font-bold text-primary">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
            </CardContent>
          </Card>
        ))}
      </dl>
    </section>
  )
}

export function Focus() {
  return (
    <Section
      id="focus"
      title="What I work on"
      intro="Three connected tracks. Each links to code you can read."
      muted
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {tracks.map((track) => (
          <Card key={track.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl text-primary">{track.title}</CardTitle>
              <CardDescription className="text-base">{track.pitch}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-6">
              <Bullets items={track.points} />
              <div className="flex flex-wrap gap-2">
                {track.links.map((link) => (
                  <ExternalLinkButton key={link.href} href={link.href}>
                    {link.label}
                  </ExternalLinkButton>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function AppRow({ app }: { app: AppEntry }) {
  return (
    <li className="flex flex-col gap-1 rounded-md border p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium">
          {app.link ? (
            <a href={app.link} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
              {app.title}
            </a>
          ) : (
            app.title
          )}
        </p>
        <span className="whitespace-nowrap text-xs text-muted-foreground">
          {app.category} · {app.year}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{app.description}</p>
      {app.highlight && <p className="text-xs font-medium text-primary">{app.highlight}</p>}
      <div className="mt-1 flex flex-wrap gap-1">
        {app.tech.map((tech) => (
          <Badge key={tech} variant="outline" className="text-xs">
            {tech}
          </Badge>
        ))}
      </div>
    </li>
  )
}

export function Work() {
  return (
    <Section id="work" title="Featured work" intro="Open source and production work, with real numbers and honest limitations.">
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((item) => (
          <Card key={item.title} className="flex flex-col">
            <CardHeader>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{item.kicker}</p>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription className="text-sm leading-relaxed">{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-5">
              <Bullets items={item.highlights} />
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {item.tech.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                {item.links.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {item.links.map((link) => (
                      <ExternalLinkButton key={link.href} href={link.href}>
                        {link.label}
                      </ExternalLinkButton>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Private codebase. Happy to walk through the design in an interview.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <details className="mt-8 rounded-lg border p-4">
        <summary className="cursor-pointer font-medium">
          Selected shipped apps ({apps.length}) and other packages ({packages.length})
        </summary>
        <p className="mb-4 mt-3 text-sm text-muted-foreground">
          A selection of public store listings and pub.dev packages, newest first. Some client work cannot be shown.
        </p>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Packages</h3>
        <ul className="mb-6 grid gap-3 md:grid-cols-2">
          {packages.map((app) => (
            <AppRow key={app.title} app={app} />
          ))}
        </ul>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Apps</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {apps.map((app) => (
            <AppRow key={app.title} app={app} />
          ))}
        </ul>
      </details>
    </Section>
  )
}

export function Leadership() {
  return (
    <Section
      id="leadership"
      title="Leadership and impact"
      intro="I lead by building the standard, the tool and the guardrail, then teaching people to use them."
      muted
    >
      <div className="grid gap-6 md:grid-cols-2">
        {leadership.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-6">
        {experiences.map((exp) => (
          <Card key={`${exp.company}-${exp.period}`}>
            <CardHeader>
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="text-xl">{exp.title}</CardTitle>
                  <CardDescription className="text-base font-medium text-primary">{exp.company}</CardDescription>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" aria-hidden />
                    {exp.period}
                  </p>
                  <p className="mt-1 flex items-center gap-2">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {exp.location}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Bullets items={exp.points} />
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export function ResearchSection() {
  return (
    <Section
      id="research"
      title="Research"
      intro="Empirical, reproducible work on the security and reliability of AI-assisted software engineering."
      muted
    >
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Research interests">
        {researchInterests.map((interest) => (
          <Badge key={interest} variant="outline">
            {interest}
          </Badge>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {research.map((item) => (
          <Card key={item.title} className="flex flex-col">
            <CardHeader>
              <Badge className="w-fit">
                {item.status}
              </Badge>
              <CardTitle className="mt-2 text-base leading-snug">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              {item.href && <ExternalLinkButton href={item.href}>Open</ExternalLinkButton>}
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        ORCID:{" "}
        <a href={links.orcid} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          0009-0004-8061-4447
        </a>
        {" · "}
        <a href={links.scholar} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          Google Scholar
        </a>
      </p>
    </Section>
  )
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Technical expertise">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <Card key={group.category}>
            <CardHeader>
              <CardTitle className="text-lg">{group.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function CertCard({ cert }: { cert: Certification }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base leading-tight">{cert.title}</CardTitle>
        <CardDescription>
          {cert.issuer} · {cert.date}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {cert.link && (
          <ExternalLinkButton href={cert.link}>View certificate</ExternalLinkButton>
        )}
      </CardContent>
    </Card>
  )
}

export function Credentials() {
  return (
    <Section id="credentials" title="Education and certifications" muted>
      <div className="mb-10 grid gap-6 md:grid-cols-2">
        {education.map((item) => (
          <Card key={item.degree}>
            <CardHeader>
              <CardTitle className="text-lg">{item.degree}</CardTitle>
              <CardDescription>{item.school}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{item.period}</span>
              <Badge variant="outline">{item.score}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <h3 className="mb-4 text-xl font-semibold">Security and agent engineering</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featuredCertifications.map((cert) => (
          <CertCard key={cert.title} cert={cert} />
        ))}
      </div>

      <details className="mt-8 rounded-lg border p-4">
        <summary className="cursor-pointer font-medium">More courses ({moreCertifications.length})</summary>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {moreCertifications.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </details>
    </Section>
  )
}

export function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <div className="max-w-2xl">
        <p className="mb-6 text-lg text-muted-foreground">
          Hiring for mobile, mobile-security or applied-AI engineering, or working on on-device ML security or CI/CD
          research? I would like to hear about it.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <a href={links.email}>
              <Mail className="mr-2 h-5 w-5" />
              Email me
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.medium} target="_blank" rel="noopener noreferrer">
              Medium
            </a>
          </Button>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 px-4 py-8">
      <p className="mx-auto max-w-6xl text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
