import { ArrowRight, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">About AI Automate</h1>
            <p className="mt-4 text-lg text-slate-600">We help businesses use AI to cut costs, save time, and grow faster.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900">Our mission</h2>
              <p className="mt-4 text-slate-600">
                AI Automate was started to solve a simple problem: most businesses know AI can help them,
                but they don’t know where to start or who to trust to build real systems.
              </p>
              <p className="mt-4 text-slate-600">
                We cut through the noise. We don’t sell strategy decks. We build working automation,
                AI agents, and internal tools that your team can use immediately.
              </p>
              <p className="mt-4 text-slate-600">
                Our approach is practical, fast, and transparent. We agree on scope and price upfront,
                then ship in days — not months.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900">Meet Ashish</h2>
              <p className="mt-4 text-slate-600">
                Ashish is the founder of AI Automate. He specializes in helping businesses implement
                AI agents, workflow automation, and vibe-coded MVPs without bloated dev teams.
              </p>
              <p className="mt-4 text-slate-600">
                His focus is on shipping fast, measurable systems — from customer support agents
                and lead capture workflows to content engines and internal dashboards.
              </p>
              <div className="mt-6 space-y-2 text-sm">
                <a href="mailto:ashishsmithai@gmail.com" className="flex items-center gap-2 text-slate-600 hover:text-brand-600">
                  <Mail className="h-4 w-4" /> ashishsmithai@gmail.com
                </a>
                <a href="https://wa.me/918376838532" className="flex items-center gap-2 text-slate-600 hover:text-brand-600">
                  <Phone className="h-4 w-4" /> +91 8376838532
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Our values</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-slate-800 p-6">
              <h3 className="text-lg font-semibold text-brand-400">Ship, don’t pitch</h3>
              <p className="mt-2 text-slate-300">We deliver real systems, not long proposals or theoretical roadmaps.</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-6">
              <h3 className="text-lg font-semibold text-brand-400">Transparency first</h3>
              <p className="mt-2 text-slate-300">Clear pricing, clear scope, and honest timelines from day one.</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-6">
              <h3 className="text-lg font-semibold text-brand-400">Business outcomes</h3>
              <p className="mt-2 text-slate-300">Every build is measured by time saved, cost cut, or revenue gained.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Let’s build your first AI system</h2>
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
