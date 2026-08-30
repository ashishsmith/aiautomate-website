import { ArrowRight, Search, PenTool, Rocket, Users } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const steps = [
  {
    icon: Search,
    title: 'Discovery Call',
    description:
      'We understand your business, your bottlenecks, and the tasks eating up your team’s time. We identify the highest-ROI automation opportunity to start with.',
  },
  {
    icon: PenTool,
    title: 'System Design',
    description:
      'We map the workflow, choose the right tools, and define success metrics. You get a clear scope, timeline, and fixed price before anything is built.',
  },
  {
    icon: Rocket,
    title: 'Build \u0026 Deploy',
    description:
      'We use n8n, Make, OpenAI, and vibe coding to build and deploy your system in days. Real working software, not presentations.',
  },
  {
    icon: Users,
    title: 'Train \u0026 Handover',
    description:
      'We walk your team through the system, provide documentation, and make sure you can operate it confidently. Optional monthly optimization retainers available.',
  },
]

export default function HowItWorks() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">How It Works</h1>
            <p className="mt-4 text-lg text-slate-600">From first conversation to live system in four simple steps.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative mb-12 flex flex-col gap-6 rounded-xl border border-slate-200 bg-white p-8 last:mb-0 lg:flex-row lg:items-start"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                  <step.icon className="h-7 w-7 text-brand-600" />
                </div>
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-navy-900">{step.title}</h2>
                  </div>
                  <p className="text-slate-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">What you can expect</h2>
            <div className="mt-8 grid gap-6 text-left md:grid-cols-3">
              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-lg font-semibold text-brand-400">No bloated process</h3>
                <p className="mt-2 text-slate-300">We don’t deliver 50-page decks. We deliver working systems.</p>
              </div>
              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-lg font-semibold text-brand-400">Fixed scope \u0026 price</h3>
                <p className="mt-2 text-slate-300">No surprise invoices. Scope and cost are agreed before build begins.</p>
              </div>
              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-lg font-semibold text-brand-400">Fast delivery</h3>
                <p className="mt-2 text-slate-300">Most first systems ship within 7–14 days.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to see your first automation?</h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-base font-medium text-brand-600 hover:bg-slate-100"
          >
            Start with a Free Call
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
