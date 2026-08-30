import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <p className="text-xl font-bold text-white">AI Automate</p>
            <p className="mt-2 text-sm">AI systems for growing businesses.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Pages</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Contact</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> ashishsmithai@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +91 8376838532
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm">
          © 2026 AI Automate. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
