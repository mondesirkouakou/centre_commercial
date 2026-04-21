'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LayoutGrid } from 'lucide-react'

const navLinks = [
  { href: '#accueil',     label: 'Bienvenue'    },
  { href: '#secteurs',    label: 'Nos secteurs' },
  { href: '#vendeurs',    label: 'Vendeurs'     },
  { href: '#succursales', label: 'Succursales'  },
  { href: '#services',    label: 'Services'     },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navCls = scrolled
    ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100 py-3'
    : 'bg-transparent py-5'

  const linkCls = scrolled
    ? 'text-slate-600 hover:text-blue-600'
    : 'text-white/90 hover:text-white'

  const burgerCls = scrolled ? 'text-slate-700' : 'text-white'

  return (
    <nav className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${navCls}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group" aria-label="Accueil Centre Commercial">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <LayoutGrid className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <span className={`font-bold text-lg tracking-tight hidden sm:block ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              Centre Commercial
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium text-sm transition-all hover:scale-105 ${linkCls}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="#reservation"
              className="bg-blue-600 text-white rounded-xl px-6 py-2.5 font-bold text-sm hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
            >
              Nos Stands →
            </Link>
          </div>

          {/* Burger mobile */}
          <button
            className={`md:hidden p-2 rounded-xl transition-colors ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isOpen}
          >
            {isOpen
              ? <X className={`w-6 h-6 ${burgerCls}`} />
              : <Menu className={`w-6 h-6 ${burgerCls}`} />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2 p-6 h-[calc(100vh-64px)] overflow-y-auto">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-slate-800 hover:text-blue-600 font-semibold text-lg py-4 px-4 rounded-2xl hover:bg-blue-50 block transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4"
              >
                <Link
                  href="#reservation"
                  className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold text-lg hover:bg-blue-700 transition-all text-center block shadow-lg shadow-blue-200"
                  onClick={() => setIsOpen(false)}
                >
                  Nos Stands →
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
