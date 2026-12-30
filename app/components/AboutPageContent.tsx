'use client'

import Image from 'next/image'
import Divider from './Divider'
import GeometricMarker, { type MarkerVariant } from './GeometricMarker'
import { FadeUp, SectionHeading, StaggerGrid, StaggerCard } from './Motion'

const PHOTO_SRC: string | null = '/images/andy.jpg'

interface FocusArea {
  marker: MarkerVariant
  title: string
  desc: string
  featured?: boolean
}

const FOCUS_AREAS: FocusArea[] = [
  {
    marker: 'orb',
    title: 'Cloud Infrastructure',
    desc: 'Microsoft Entra ID, identity governance, and resilient cloud operations. Expanding deeper across Azure, AWS, and Google Cloud environments.',
    featured: true,
  },
  {
    marker: 'axis',
    title: 'Systems Administration',
    desc: 'Windows Server, MDM, and endpoint architecture across complex multi-location enterprise environments.',
  },
  {
    marker: 'shield',
    title: 'IT Security',
    desc: 'RACF, Windows security, GRC workflows, and security analysis in high-stakes environments where reliability matters.',
  },
  {
    marker: 'compass',
    title: 'Web Development',
    desc: 'Designing and shipping fast static web applications with clean fundamentals, careful typography, and deliberate structure.',
  },
]

const JOURNEY = [
  `It started with a Tandy 1000HX. My uncle passed it down to us when I was a kid, and I thought I was one step closer to working on a starship. Growing up watching Star Trek, Star Wars, and the Alien films, I was convinced it was unfair that we did not have that level of technology yet. When that computer landed in our house, I spent endless hours learning MS-DOS and Windows 3.0, and eventually took the whole thing apart screw by screw just to see what was inside.`,
  `In high school I took keyboarding and Visual Basic 6 classes. Programming did not click right away, and I assumed IT would probably require a degree I did not have. So I took a path through customer service, where I ended up working with AS/400 systems and quietly became the person everyone came to when something did not work. A few years in, I applied for a helpdesk position on a whim. No formal training, no credentials on paper. I did not expect to get it. I got the call, got the offer, and never looked back.`,
  `From the helpdesk I moved into remote job entry and batch processing in mainframe environments, working with JCL, COBOL, RACF, and QWS3270. That work led me to an enterprise IT security team, where I was introduced to Microsoft Azure for the first time. Identity architecture clicked immediately and became a core focus.`,
  `Later, as part of a two-person IT team supporting a large multi-location organization, I took ownership of the full picture: infrastructure, identity management, MDM, SharePoint, and GRC. I also inherited the company website, a VB.NET Framework 3 application. I migrated it to ASP.NET Core, then again to WordPress, largely on my own initiative. Somewhere in that process I realized I genuinely enjoyed web development. That led directly to building Andificus, my current creative and technical home on the web.`,
]

export default function AboutPageContent() {
  return (
    <main className="aboutMain">

      {/* ── Hero ── */}
      <FadeUp>
        <section className="aboutHero" aria-label="Introduction">
          {PHOTO_SRC && (
            <div className="portraitFrame">
              <Image
                src={PHOTO_SRC}
                alt="Andrew Wentzloff"
                width={184}
                height={184}
                priority
                className="portraitImage"
              />
            </div>
          )}
          <div className="aboutIntro">
            <p className="eyebrow aboutEyebrow">
              Technologist · Creator · Lifelong Learner
            </p>
            <h1 className="titleHeading">
              Andrew Wentzloff
            </h1>
            <p className="aboutLead">
              Fifteen years of hands-on technology work spanning mainframe operations,
              enterprise security, cloud infrastructure, and modern web development.
              Based in the Quad Cities. Open to remote, hybrid, and local opportunities.
            </p>
            <div className="aboutActions">
              <a
                href="https://www.linkedin.com/in/andywentzloff"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnPrimary"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/andificus"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnGhost"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </FadeUp>

      <Divider />

      {/* ── My Journey ── */}
      <FadeUp delay={0.08}>
        <section className="aboutSection">
          <SectionHeading title="My Journey" />
          <div className="card journeyCard">
            {JOURNEY.map((para, i) => (
              <div key={i} className="journeyEntry">
                <p className="p">{para}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeUp>

      <Divider />

      {/* ── Areas of Focus ── */}
      <FadeUp delay={0.12}>
        <section className="aboutSection">
          <SectionHeading title="Areas of Focus" />
          <StaggerGrid className="aboutFocusGrid">
            {FOCUS_AREAS.map((area) => (
              <StaggerCard key={area.title}>
                <article
                  className={`card aboutFocusCard${area.featured ? ' cardFeatured' : ''}`}
                >
                  <GeometricMarker variant={area.marker} />
                  <h3 className="aboutFocusTitle">{area.title}</h3>
                  <p className="p">{area.desc}</p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>
      </FadeUp>

      <Divider />

      {/* ── Beyond Work ── */}
      <FadeUp delay={0.16}>
        <section className="aboutSection">
          <SectionHeading title="Beyond Work" />
          <div className="card beyondCard">
            <p className="p">
              Outside of technology I am working on a fantasy novel, a long-term project
              that takes as much patience and discipline as any technical challenge. I do
              art, graphic design, and photography, which is probably why I care as much
              about how things look as how they work. When I am not building or creating
              something I am reading or gaming. Same curiosity, different inputs.
            </p>
          </div>
        </section>
      </FadeUp>

    </main>
  )
}