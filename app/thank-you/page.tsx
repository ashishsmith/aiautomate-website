import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function ThankYou() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <div className="mb-6 flex justify-center">
            <CheckCircle2 className="h-16 w-16 text-brand-600" />
          </div>
          <h1 className="text-4xl font-bold text-navy-900">Thank you!</h1>
          <p className="mt-4 text-lg text-slate-600">
            Your message has been sent. We’ll get back to you within 24 hours.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-white hover:bg-brand-700"
          >
            Back to Home
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}
