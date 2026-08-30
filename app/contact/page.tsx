import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy-900">Contact Us</h1>
            <p className="mt-4 text-lg text-slate-600">Book a free 30-minute strategy call or send us a message.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900">Send a message</h2>
              <form
                action="https://formsubmit.co/ashishsmithai@gmail.com"
                method="POST"
                className="mt-6 space-y-4"
              >
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://aiautomate.in/thank-you" />

                <div>
                  <label className="block text-sm font-medium text-slate-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Company (optional)</label>
                  <input
                    type="text"
                    name="company"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-brand-500 focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
                >
                  Send Message
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-navy-900">Direct contact</h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 text-brand-600" />
                    <div>
                      <p className="font-medium text-slate-900">Email</p>
                      <a href="mailto:ashishsmithai@gmail.com" className="text-slate-600 hover:text-brand-600">
                        ashishsmithai@gmail.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 text-brand-600" />
                    <div>
                      <p className="font-medium text-slate-900">Phone / WhatsApp</p>
                      <a href="https://wa.me/918376838532" className="text-slate-600 hover:text-brand-600">
                        +91 8376838532
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-brand-600" />
                    <div>
                      <p className="font-medium text-slate-900">Location</p>
                      <p className="text-slate-600">India (serving clients globally)</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-brand-600 p-8 text-white">
                <h3 className="text-xl font-bold">Prefer to book a call?</h3>
                <p className="mt-2 text-brand-100">
                  Choose a time that works for you and we’ll walk through your automation opportunity.
                </p>
                <Link
                  href="https://calendly.com/ashishsmithai"
                  target="_blank"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-brand-600 hover:bg-slate-100"
                >
                  Book on Calendly
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
