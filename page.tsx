import Link from 'next/link'
import { ArrowRight, Bot, Zap, Code2, BarChart3, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              Automate the repetitive.
              <br />
              Scale the human.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              We design and deploy AI agents, automation workflows, and vibe-coded systems
              for businesses that want to move faster without hiring slower.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-medium text-white hover:bg-brand-700"
              >
                Book a Strategy Call
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                See Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-slate-500">
            Built with modern AI & automation tools
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-8 text-slate-400">
            <span className="font-semibold">n8n</span>
            <span className="font-semibold">Make</span>
            <span className="font-semibold">OpenAI</span>
            <span className="font-semibold">Claude</span>
            <span className="font-semibold">Vercel</span>
            <span className="font-semibold">Next.js</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-navy-900">What We Build</h2>
            <p className="mt-4 text-lg text-slate-600">Practical AI systems that run 24/7 behind your business.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: 'AI Automation',
                desc: 'Connect CRM, email, WhatsApp, Slack, and Google Sheets with n8n/Make workflows.',
              },
              {
                icon: Bot,
                title: 'AI Agents',
                desc: 'Customer support, outbound SDR, appointment booking, and voice receptionist agents.',
              },
              {
                icon: Code2,
                title: 'Vibe-Coded MVPs',
                desc: 'Rapid internal tools, dashboards, and client portals built with Next.js + AI.',
              },
              {
                icon: BarChart3,
                title: 'AI Marketing Systems',
                desc: 'Content factories, SEO automation, LinkedIn workflows, and lead capture systems.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50">
                  <service.icon className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-medium text-brand-600 hover:text-brand-700"
            >
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why AI Automate */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-navy-900">Why Work With Us</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Working systems, not slide decks',
                desc: 'You get real workflows, real agents, and real dashboards — not strategy documents.',
              },
              {
                title: 'Built in days, not quarters',
                desc: 'We use vibe coding and no-code/low-code tools to ship fast and iterate quickly.',
              },
              {
                title: 'Transparent, fixed-scope pricing',
                desc: 'No hourly black boxes. We agree on scope, price, and delivery before we build.',
              },
            ].map((item, index) => (
              <div key={index} className="rounded-xl bg-white p-8 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-100">
                  <CheckCircle2 className="h-5 w-5 text-brand-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div>
              <p className="text-4xl font-bold text-brand-400">80%</p>
              <p className="mt-2 text-slate-300">faster repetitive workflows</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-400">60%</p>
              <p className="mt-2 text-slate-300">reduction in manual tasks</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-400">24/7</p>
              <p className="mt-2 text-slate-300">AI agent coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-navy-900">What Clients Say</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                quote: 'They built a WhatsApp booking agent for our clinic in under a week. Patients love the convenience.',
                author: 'Healthcare Clinic Owner',
                role: 'Munger, Bihar',
              },
              {
                quote: 'Our content workflow went from hours to minutes. We finally publish consistently without hiring a full team.',
                author: 'SaaS Founder',
                role: 'Personal Brand Platform',
              },
              {
                quote: 'Finally, an AI partner that ships real systems instead of just talking about them.',
                author: 'Startup Founder',
                role: 'B2B SaaS',
              },
            ].map((t, index) => (
              <div key={index} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="italic text-slate-700">"{t.quote}"</p>
                <div className="mt-4">
                  <p className="font-semibold text-navy-900">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Ready to automate your business?</h2>
          <p className="mt-4 text-lg text-brand-100">
            Book a free 30-minute strategy call. We’ll identify your highest-ROI automation opportunity.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-base font-medium text-brand-600 hover:bg-slate-100"
            >
              Book a Call Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
