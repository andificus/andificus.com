import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <Image
        src="/images/andificus-mark.png"
        alt=""
        aria-hidden="true"
        width={190}
        height={190}
        className="footerWatermark"
      />
      <div className="footer-inner">
        <div className="footer-left">
          <span className="brand">Andificus</span>
          <span className="copyright">© {new Date().getFullYear()} Andrew Wentzloff</span>
          <span className="footerMotto">Create · Explore · Understand</span>
        </div>
        <nav className="footer-right" aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <a
            href="https://www.linkedin.com/in/andywentzloff"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/andificus"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}
