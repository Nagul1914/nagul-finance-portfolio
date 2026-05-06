import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  TrendingUp
} from "lucide-react";
import { Header } from "@/components/Header";
import { DashboardPreview } from "@/components/DashboardPreview";
import { SectionHeading } from "@/components/SectionHeading";
import {
  certifications,
  education,
  experience,
  focusAreas,
  profile,
  projects,
  skills,
  stats
} from "@/data/profile";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="relative overflow-hidden bg-ink text-white">
          <div className="absolute inset-0 bg-grid bg-[length:36px_36px] opacity-70" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent" />
          <div className="relative mx-auto grid min-h-screen max-w-7xl gap-12 px-5 pb-14 pt-28 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:px-8">
            <div>
              <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.08] px-4 py-2 text-sm text-mint">
                <MapPin className="h-4 w-4" aria-hidden />
                {profile.location}
                <span className="text-white/30">|</span>
                Open to finance analytics, FP&A, reporting, and BI roles
              </div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
                Financial Data Analyst turning FP&A, reporting, and transaction data into decision-ready insights.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
                {profile.headline}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="button-primary" href={profile.resume} download>
                  <Download className="h-5 w-5" aria-hidden />
                  Download Resume
                </a>
                <a className="button-secondary" href="#projects">
                  View Finance Projects
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {focusAreas.map((item) => (
                  <span key={item} className="rounded-full border border-white/[0.15] bg-white/[0.07] px-3 py-1.5 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <DashboardPreview />
          </div>
        </section>

        <section className="bg-white py-8 dark:bg-ink">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-slate-200 bg-paper p-5 dark:border-white/10 dark:bg-white/5">
                <div className="text-3xl font-semibold text-ink dark:text-white">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <SectionHeading eyebrow="Profile" title="Finance, BI, and data quality in one analyst profile" />
            <div className="space-y-6 text-base leading-8 text-slate-700 dark:text-slate-300">
              <p>{profile.summary}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="info-panel">
                  <BriefcaseBusiness className="h-5 w-5 text-signal" aria-hidden />
                  <h3>Best-fit roles</h3>
                  <p>Financial Analyst, FP&A Analyst, Finance Data Analyst, Business Analyst, Financial Reporting Analyst.</p>
                </div>
                <div className="info-panel">
                  <ShieldCheck className="h-5 w-5 text-signal" aria-hidden />
                  <h3>Core domains</h3>
                  <p>Banking and financial services, risk and compliance, payments and transactions, customer analytics.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-shell bg-white dark:bg-white/[0.03]">
          <SectionHeading
            eyebrow="Skills"
            title="Keyword-rich finance analytics toolkit"
            description="Grouped for recruiter scanning across FP&A, financial reporting, BI, data validation, cloud data, and business analysis."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((group) => (
              <article key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell">
          <SectionHeading
            eyebrow="Experience"
            title="Financial reporting, planning, dashboards, and stakeholder-ready analysis"
          />
          <div className="mt-10 space-y-6">
            {experience.map((role) => (
              <article key={`${role.company}-${role.dates}`} className="timeline-card">
                <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 dark:border-white/10 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3>{role.title}</h3>
                    <p>{role.company} | {role.location}</p>
                  </div>
                  <span>{role.dates}</span>
                </div>
                <ul className="mt-5 grid gap-3">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell bg-white dark:bg-white/[0.03]">
          <SectionHeading
            eyebrow="Projects"
            title="Finance analytics case studies"
            description="Project summaries aligned to forecasting, financial reporting, cloud data pipelines, transaction monitoring, and risk analytics."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.title} className="project-card">
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-lg bg-ink p-3 text-mint dark:bg-white/10">
                    {index === 0 ? <BarChart3 className="h-6 w-6" aria-hidden /> : index === 1 ? <TrendingUp className="h-6 w-6" aria-hidden /> : <ShieldCheck className="h-6 w-6" aria-hidden />}
                  </div>
                  <span>{project.tag}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="impact">{project.impact}</p>
                <ul>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="credentials" className="section-shell">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Education" title="Data science foundation for finance analytics" />
              {education.map((item) => (
                <div key={item.degree} className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <h3 className="text-xl font-semibold">{item.degree}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{item.school} | {item.location}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.dates}</p>
                </div>
              ))}
            </div>
            <div>
              <SectionHeading eyebrow="Certifications" title="BI and visualization credentials" />
              <div className="mt-8 grid gap-4">
                {certifications.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-ink py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mint">Recruiter CTA</p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
                  Looking for a finance analyst who can bridge FP&A, BI dashboards, SQL/Python analysis, and stakeholder reporting?
                </h2>
                <p className="mt-5 max-w-2xl text-slate-300">
                  I am available for Financial Analyst, FP&A Analyst, Finance Data Analyst, Business Analyst, and Financial Reporting Analyst opportunities.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.07] p-6 shadow-glow">
                <div className="grid gap-3">
                  <a className="contact-link" href={`mailto:${profile.email}`}>
                    <Mail className="h-5 w-5" aria-hidden />
                    {profile.email}
                  </a>
                  <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin className="h-5 w-5" aria-hidden />
                    LinkedIn Profile
                    <ExternalLink className="ml-auto h-4 w-4" aria-hidden />
                  </a>
                  <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
                    <Github className="h-5 w-5" aria-hidden />
                    GitHub Portfolio
                    <ExternalLink className="ml-auto h-4 w-4" aria-hidden />
                  </a>
                  <a className="button-primary mt-3 justify-center" href={profile.resume} download>
                    <Download className="h-5 w-5" aria-hidden />
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
