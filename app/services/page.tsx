import { ArrowRight, Zap, Bot, Code2, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const services = [
  {
    icon: Zap,
    title: 'AI Automation',
    subtitle: 'Connect your tools. Remove manual work.',
    description:
      'We build workflows using n8n and Make that connect your CRM, email, WhatsApp, Slack, Google Sheets, accounting software, and more. From lead routing to invoice processing, we automate the repetitive tasks that slow your team down.',
    examples: [
      'Lead capture → enrichment → CRM routing',
      'Invoice processing and approval workflows',
      'Employee onboarding checklists',
      'Daily/weekly reporting automation',
    ],
  },
  {
    icon: Bot,
    title: 'AI Agents',
    subtitle: '24/7 digital workers for customer-facing tasks.',
    description:
      'We design AI agents that handle real conversations and take real actions. Every agent is grounded in your business rules and escalates to humans when needed.',
    examples: [
      'Website and WhatsApp customer support agents',
      'Outbound SDR agents for lead qualification',
      'Appointment booking and reminder agents',
      'AI voice receptionists for calls',
    ],
  },
  {
    icon: Code2,
    title: 'Vibe-Coded MVPs',
    subtitle: 'Ship internal tools and client portals in days.',
    description:
      'Using vibe coding with Cursor, Claude, and modern stacks, we build functional web apps fast. No long dev cycles. No bloated teams. Just working software.',
    examples: [
      'Internal dashboards and admin panels',
      'Client portals and booking systems',
      'Landing pages and micro-SaaS MVPs',
      'AI-powered productivity tools',
    ],
  },
  {
    icon: BarChart3,
    title: 'AI Marketing Systems',
    subtitle: 'Produce more content without more people.',
    description:
      'We build AI content engines that generate SEO articles, LinkedIn posts, newsletters, and ad variants at scale — all with human review gates and brand voice control.',
    examples: [
      'SEO content factories with research + writing',
      'LinkedIn carousel and newsletter workflows',
      'Ad copy generation and A/B testing',
      'Lead magnet and landing page builders',
    ],
  },
]

export default function Services() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">Services</h1>
            <p className="mt-4 text-lg text-slate-600">End-to-end AI systems for businesses ready to move faster.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:p-12"
              >
                <div className="flex flex-col gap-8 lg:flex-row">
                  <div className="lg:w-1/3">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50">
                      <service.icon className="h-7 w-7 text-brand-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-navy-900">{service.title}</h2>
                    <p className="mt-2 text-brand-600 font-medium">{service.subtitle}</p>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-slate-600">{service.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {service.examples.map((example, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Not sure what you need?</h2>
          <p className="mt-4 text-lg text-brand-100">
            Book a free discovery call and we’ll map out the best starting point for your business.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-base font-medium text-brand-600 hover:bg-slate-100"
          >
            Book a Free Call
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
