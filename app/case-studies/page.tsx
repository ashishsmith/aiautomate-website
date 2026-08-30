import { ArrowRight, Bot, Calendar, FileText } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const cases = [
  {
    icon: Bot,
    title: 'AI Customer Support Agent',
    industry: 'Healthcare',
    description:
      'A busy clinic needed a 24/7 channel for patients to ask questions and book appointments. We built a WhatsApp and website chat agent that answers FAQs, captures patient details, and confirms appointment slots.',
    results: [
      '24/7 patient engagement',
      '50+ support hours saved per week',
      'Faster appointment booking',
      'Human handoff for sensitive cases',
    ],
  },
  {
    icon: FileText,
    title: 'AI Content Factory',
    industry: 'Personal Brand / SaaS',
    description:
      'A founder wanted to publish more consistently without building a content team. We built a research-to-publish workflow that turns one topic into LinkedIn carousel copy and a cited newsletter.',
    results: [
      'Content cycle from 6 hours to 30 minutes',
      'Consistent weekly publishing',
      'Review gate before anything goes live',
      'Reusable templates for every post',
    ],
  },
  {
    icon: Calendar,
    title: 'AI Lead Capture \u0026 Routing',
    industry: 'B2B Services',
    description:
      'A service business was losing leads because response time was too slow. We built an AI lead capture system that qualifies inquiries, routes hot leads to sales, and nurtures cold leads automatically.',
    results: [
      '50% faster first response',
      'Better lead qualification',
      'No lead lost in inbox',
      'Automated follow-up sequence',
    ],
  },
]

export default function CaseStudies() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">Case Studies</h1>
            <p className="mt-4 text-lg text-slate-600">Real systems we’ve built for real businesses.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {cases.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div className="lg:w-1/3">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50">
                      <item.icon className="h-7 w-7 text-brand-600" />
                    </div>
                    <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {item.industry}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-navy-900">{item.title}</h2>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-slate-600">{item.description}</p>
                    <div className="mt-6 rounded-xl bg-slate-50 p-6">
                      <h3 className="mb-3 font-semibold text-navy-900">Results</h3>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {item.results.map((result, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Want a case study like these?</h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-base font-medium text-brand-600 hover:bg-slate-100"
          >
            Book a Call
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
