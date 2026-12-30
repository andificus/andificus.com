'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AndificusLogo from './AndificusLogo'

const NAV_LINKS = [
  { label: 'About',   href: '/about' },
  { label: 'Connect', href: '/#connect' },
]

export default function NavBar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Lock body scroll and support Escape key when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    if (menuOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="navbar" role="banner">
        <nav className="navbarInner" aria-label="Main navigation">

          {/* Brand */}
          <Link href="/" className="brandLink" aria-label="Andificus home" onClick={closeMenu}>
            <AndificusLogo height={38} />
          </Link>

          {/* Desktop links */}
          <div className="navbarLinks" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = link.href === pathname
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`navLink${isActive ? ' navLinkActive' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  role="listitem"
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="hamburgerLine" style={{
              transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none',
            }} />
            <span className="hamburgerLine" style={{
              opacity: menuOpen ? 0 : 1,
            }} />
            <span className="hamburgerLine" style={{
              transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none',
            }} />
          </button>

        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="mobileOverlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((link, i) => {
              const isActive = link.href === pathname
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25, delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className={`mobileNavLink${isActive ? ' mobileNavLinkActive' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              )
            })}

            <motion.div
              className="mobileTagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <span>Create</span>
              <span className="mobileTaglineDot" />
              <span>Explore</span>
              <span className="mobileTaglineDot" />
              <span>Understand</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
