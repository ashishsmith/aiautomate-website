import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const plans = [
  {
    name: 'Starter',
    price: '₹15,000',
    subtitle: 'One focused automation',
    features: [
      '1 automation workflow',
      'n8n or Make setup',
      '1 tool integration (e.g. Google Sheets, Gmail, Slack)',
      'Basic documentation',
      'Email support for 14 days',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    price: '₹40,000',
    subtitle: 'Multiple workflows or one AI agent',
    features: [
      'Up to 3 workflows OR 1 AI agent',
      'CRM / WhatsApp / Slack integration',
      'Knowledge base setup',
      'Lead capture or handoff logic',
      '30-day support',
    ],
    cta: 'Most Popular',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    subtitle: 'Full AI system for your business',
    features: [
      'Multiple AI agents and workflows',
      'Voice / phone integration',
      'Custom web dashboard or portal',
      'Monthly optimization retainer',
      'Priority support',
    ],
    cta: 'Talk to Us',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">Pricing</h1>
            <p className="mt-4 text-lg text-slate-600">Fixed-scope builds. No hourly mystery. No surprises.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border p-8 shadow-sm ${
                  plan.popular
                    ? 'border-brand-600 bg-white'
                    : 'border-slate-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}
                <h2 className="text-xl font-bold text-navy-900">{plan.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{plan.subtitle}</p>
                <p className="mt-4 text-3xl font-bold text-navy-900">{plan.price}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-medium ${
                    plan.popular
                      ? 'bg-brand-600 text-white hover:bg-brand-700'
                      : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">Need a monthly retainer?</h2>
          <p className="mt-4 text-slate-600">
            After your first build, we offer ongoing optimization retainers starting at ₹10,000/month.
            Includes monitoring, prompt improvements, new workflow additions, and priority support.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium"
          >
            Discuss a retainer <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
