'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

// ── Fade + slide up on scroll ──────────────────────────────────────────────
export function FadeUp({
  children,
  delay = 0,
  className,
  style,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ── Staggered grid of cards ────────────────────────────────────────────────
export function StaggerGrid({
  children,
  style,
  className,
}: {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        visible: { transition: { staggerChildren: 0.09 } },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  )
}

// ── Individual card in a stagger grid ─────────────────────────────────────
export function StaggerCard({
  children,
  className,
  style,
  hoverLift = true,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  hoverLift?: boolean
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.2 } } : undefined}
    >
      {children}
    </motion.div>
  )
}

// ── Section heading with scroll reveal ────────────────────────────────────
export function SectionHeading({
  id,
  title,
  subtitle,
}: {
  id?: string
  title: string
  subtitle?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className="sectionHeadingWrap">
        <h2 id={id} className="h2" style={{ margin: 0 }}>{title}</h2>
        {subtitle && (
          <p className="p" style={{ marginTop: 8 }}>{subtitle}</p>
        )}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className="sectionHeadingWrap"
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 id={id} className="h2" style={{ margin: 0 }}>{title}</h2>
      {subtitle && (
        <p className="p" style={{ marginTop: 8 }}>{subtitle}</p>
      )}
    </motion.div>
  )
}

// ── Hero text — word-by-word reveal in Cinzel ─────────────────────────────
export function HeroText({ text }: { text: string }) {
  const prefersReduced = useReducedMotion()
  const words = text.split(' ')

  if (prefersReduced) {
    return <h1 className="display">{text}</h1>
  }

  return (
    <motion.h1
      className="display"
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.08 } },
        hidden: {},
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.3em' }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  )
}
