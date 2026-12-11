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
              <p style={{ font: 'italic 18px var(--display)', color: 'var(--muted)', marginTop: 14, maxWidth: 220, textAlign: 'center' }}>Know Before You Buy</p>
              <p className="demo" style={{ maxWidth: 220, textAlign: 'center' }}>Gurgaon, Haryana, India</p>
            </div>
            <div>
              <h4>Explore</h4>
              <Link href="/listings">Listings</Link>
              <Link href="/markets">Markets</Link>
              <Link href="/developers">Builders</Link>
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
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Independence policy</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Methodology</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Corrections and right of reply</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Privacy policy</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Your privacy choices</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Terms of use</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Refunds and cancellations</span>
              <span style={{ display: 'block', color: 'var(--muted)', padding: '5px 0', fontSize: 14 }}>Grievance redressal</span>
              <Link href="/#request">Contact</Link>
            </div>
          </div>
          <div className="legal">
            <p>Project and registration details come from the public HRERA Gurugram registers as read on 9 Dec 2026 and may have changed since; check the HRERA website before you book. All appreciation figures are projections based on stated assumptions. They are estimates, not guarantees, and not investment advice. Verify every detail independently before investing.</p>
            <span>© 2026 NextMillion Realty</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
