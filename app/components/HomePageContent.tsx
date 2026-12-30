'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import Constellation from './Constellation'
import Divider from './Divider'
import GeometricMarker, { type MarkerVariant } from './GeometricMarker'
import {
  FadeUp,
  StaggerGrid,
  StaggerCard,
  SectionHeading,
} from './Motion'

interface FocusItem {
  marker: MarkerVariant
  title: string
  desc: string
  featured?: boolean
}

interface ExplorationItem {
  index: string
  title: string
  note: string
  featured?: boolean
}

const FOCUS: FocusItem[] = [
  {
    marker: 'orb',
    title: 'Cloud Infrastructure',
    desc: 'Studying how identity, access, and resilient architecture scale across Microsoft Entra ID and modern cloud platforms. Tracing the quiet foundations that keep complex environments steady.',
    featured: true,
  },
  {
    marker: 'compass',
    title: 'Software Craft',
    desc: 'Designing and building web applications from clean fundamentals, balancing architectural clarity with visual restraint and fast static delivery.',
  },
  {
    marker: 'aperture',
    title: 'Photography',
    desc: 'Capturing moments and studying light. A creative practice that sharpens the same eye for balance, contrast, and detail that informs good design and good code.',
  },
]

const EXPLORATIONS: ExplorationItem[] = [
  {
    index: 'I',
    title: 'Identity and Trust at Scale',
    note: 'Exploring how thoughtful governance and clear access boundaries turn complex cloud environments into systems people can rely on without friction.',
    featured: true,
  },
  {
    index: 'II',
    title: 'Sacred Geometry on the Web',
    note: 'Translating restrained proportion, obsidian surfaces, and deliberate typography into interfaces that feel calm, enduring, and free of clutter.',
  },
  {
    index: 'III',
    title: 'Light, Shadow, and Frame',
    note: 'Practicing patience behind the lens, learning how negative space and natural contrast carry mood in a single still image.',
  },
  {
    index: 'IV',
    title: 'Long-Form Worldbuilding',
    note: 'Shaping a fantasy novel over time, building history and internal consistency with the same patience and discipline required by technical craft.',
  },
]

export default function HomePageContent() {
  const prefersReduced = useReducedMotion()

  return (
    <main>

      {/* ══════════════════════════════════════════════════════
          HERO — full viewport height, centered monument
      ══════════════════════════════════════════════════════ */}
      <section className="heroSection">
        <Constellation />

        <div className="heroInner">

          {/* ── Mark + glow ── */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="heroMarkWrap"
          >
            <div aria-hidden="true" className="heroGlow" />

            <Image
              src="/images/andificus-mark.png"
              alt="Andificus symbol"
              width={376}
              height={376}
              priority
              className="heroMark"
            />
          </motion.div>

          {/* ── ANDIFICUS heading ── */}
          {prefersReduced ? (
            <h1 className="heroTitle">ANDIFICUS</h1>
          ) : (
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.06 } },
                hidden: {},
              }}
              className="heroTitle"
            >
              {'ANDIFICUS'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  style={{ display: 'inline-block' }}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          )}

          {/* ── Roles ── */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="heroRoles"
          >
            Technologist · Creator · Lifelong Learner
          </motion.p>

          {/* ── Tagline ── */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 0.88, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="heroTagline"
          >
            Building software, exploring cloud infrastructure, creating visual art,
            and documenting the journey.
          </motion.p>

          {/* ── Single Primary CTA ── */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="heroActions"
          >
            <motion.div
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            >
              <Link href="/about" className="btn btnPrimary">Enter</Link>
            </motion.div>
          </motion.div>

          {/* ── Scroll indicator ── */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.9 }}
            className="heroScroll"
            aria-hidden="true"
          >
            <div className="heroScrollLine" />
          </motion.div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTENT — below the fold
      ══════════════════════════════════════════════════════ */}
      <div className="pageContainer">

        <Divider />

        {/* ── Brand Manifesto ── */}
        <FadeUp>
          <section className="manifestoSection" aria-label="About Andificus">
            <p className="eyebrow manifestoEyebrow">The Observatory</p>
            <p className="manifestoText">
              Andificus is a quiet workshop for building, observing, and making
              sense of complex systems.
            </p>
            <p className="manifestoSubtext">
              It sits where engineering discipline meets creative craft: a place to
              study how infrastructure holds together, how interfaces feel, and how
              light and story shape what endures.
            </p>
          </section>
        </FadeUp>

        <Divider />

        {/* ── Current Focus ── */}
        <section aria-labelledby="focus-heading">
          <SectionHeading
            id="focus-heading"
            title="Current Focus"
            subtitle="Active dispatches from what I am building, studying, and creating right now."
          />

          <StaggerGrid className="focusGrid">
            {FOCUS.map((item) => (
              <StaggerCard key={item.title}>
                <article
                  className={`card focusCard${item.featured ? ' cardFeatured' : ''}`}
                >
                  <GeometricMarker variant={item.marker} />
                  <h3 className="focusTitle">{item.title}</h3>
                  <p className="p">{item.desc}</p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        <Divider />

        {/* ── Current Explorations ── */}
        <section aria-labelledby="explorations-heading">
          <SectionHeading
            id="explorations-heading"
            title="Current Explorations"
            subtitle="Questions and disciplines pulling my attention forward."
          />

          <StaggerGrid className="explorationsGrid">
            {EXPLORATIONS.map((item) => (
              <StaggerCard key={item.title}>
                <article
                  className={`card explorationCard${item.featured ? ' cardFeatured' : ''}`}
                >
                  <div className="explorationHeader">
                    <h3 className="explorationTitle">{item.title}</h3>
                    <span className="explorationIndex" aria-hidden="true">
                      {item.index}
                    </span>
                  </div>
                  <p className="explorationNote">{item.note}</p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        <Divider />

        {/* ── Connect Threshold ── */}
        <FadeUp>
          <section id="connect" className="card connectThreshold" aria-labelledby="connect-heading">
            <Image
              src="/images/andificus-mark.png"
              alt=""
              aria-hidden="true"
              width={300}
              height={300}
              className="connectWatermark"
            />
            <div className="connectContent">
              <p className="eyebrow connectEyebrow">Threshold</p>
              <h2 id="connect-heading" className="connectHeading">
                Continue the Conversation
              </h2>
              <p className="connectCopy">
                Whether you want to talk cloud architecture, web craft, or creative
                work, the best place to reach me is LinkedIn. You can also follow
                what I am building on GitHub, or step inside the About page for the
                longer story.
              </p>
              <div className="connectActions">
                <motion.a
                  href="https://www.linkedin.com/in/andywentzloff"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btnPrimary"
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  LinkedIn
                </motion.a>
                <motion.a
                  href="https://github.com/andificus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btnGhost"
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  GitHub
                </motion.a>
              </div>
            </div>
          </section>
        </FadeUp>

      </div>
    </main>
  )
}
