'use client'

import Link from 'next/link'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldUseDark = savedTheme === 'dark' || (!savedTheme && prefersDark)

    document.documentElement.classList.toggle('dark', shouldUseDark)
    setIsDark(shouldUseDark)
  }, [])

  function toggleTheme() {
    const nextThemeIsDark = !isDark

    document.documentElement.classList.toggle('dark', nextThemeIsDark)
    window.localStorage.setItem('theme', nextThemeIsDark ? 'dark' : 'light')
    setIsDark(nextThemeIsDark)
  }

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
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-50 hover:text-brand-600"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link
            href="/contact"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Book a Call
          </Link>
        </div>
      </div>
    </nav>
  )
}
