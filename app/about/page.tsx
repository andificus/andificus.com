import type { Metadata } from 'next'
import AboutPageContent from '../components/AboutPageContent'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Andrew Wentzloff, technologist and creator with 15 years of experience spanning enterprise infrastructure, cloud identity, and web development.',
  alternates: {
    canonical: 'https://andificus.com/about',
  },
}

export default function AboutPage() {
  return <AboutPageContent />
}