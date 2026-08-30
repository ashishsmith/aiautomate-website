import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-navy-900">AI Automate</Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="/services" className="hover:text-brand-600">Services</Link>
          <Link href="/how-it-works" className="hover:text-brand-600">How It Works</Link>
          <Link href="/case-studies" className="hover:text-brand-600">Case Studies</Link>
          <Link href="/pricing" className="hover:text-brand-600">Pricing</Link>
          <Link href="/about" className="hover:text-brand-600">About</Link>
          <Link href="/contact" className="hover:text-brand-600">Contact</Link>
        </div>
        <Link
          href="/contact"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Book a Call
        </Link>
      </div>
    </nav>
  )
}
