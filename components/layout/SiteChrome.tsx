import Image from 'next/image';
import Link from 'next/link';
import { DemoHeader } from './DemoHeader';

export function SiteHeader() {
  return (
    <div className="nm-demo site-chrome">
      <DemoHeader />
    </div>
  );
}

export function SiteFooter() {
  return (
    <div className="nm-demo site-chrome">
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Image className="logo-img" src="/images/nextmillion-logo-transparent.png" alt="NextMillion Realty" width={220} height={167} />
              <p style={{ font: 'italic 18px var(--display)', color: 'var(--muted)', marginTop: 14 }}>We look beyond the sales pitch.</p>
              <p className="demo">Gurgaon, Haryana, India</p>
            </div>
            <div>
              <h4>Explore</h4>
              <Link href="/listings">Listings</Link>
              <Link href="/markets">Markets</Link>
              <Link href="/#score">NextMillion Score</Link>
              <Link href="/#tools">Tools</Link>
            </div>
            <div>
              <h4>Research</h4>
              <Link href="/#reports">Builder Report Card</Link>
              <Link href="/#magazine">Magazine</Link>
              <Link href="/account">My reports</Link>
            </div>
            <div>
              <h4>Trust</h4>
              <Link href="/independence-policy">Independence policy</Link>
              <Link href="/#score">Methodology</Link>
              <Link href="/developers">Corrections and right of reply</Link>
              <Link href="/#request">Contact</Link>
            </div>
          </div>
          <div className="legal">
            <p>All appreciation figures are projections based on stated assumptions. They are estimates, not guarantees, and not investment advice. Verify every detail independently before investing.</p>
            <span>© 2026 NextMillion Realty</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
