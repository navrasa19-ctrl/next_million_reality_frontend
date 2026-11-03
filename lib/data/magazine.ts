import { MagazineIssue } from '@/types';

export const MAGAZINE_ISSUES: MagazineIssue[] = [
  {
    id: 'issue-01',
    issueNumber: 'ISSUE 01',
    title: "The Buyer's Brief",
    subtitle: 'Gurgaon Residential Intelligence · Inaugural Edition',
    coverBg: 'linear-gradient(155deg, #19170f 0%, #5a4720 100%)',
    coverAccent: '#e9c75e',
    publishDate: 'Autumn 2026',
    status: 'Published',
    summary: 'A forensic guide for the modern buyer. How to read between the lines of glossy brochures, scrutinise RERA quarterly filings, and calculate true all-inclusive acquisition cost.',
    tableOfContents: [
      'The Cost of the Super Built-Up Trap: Loading percentages examined',
      'RERA Filing Forensic: 5 red flags hidden in quarterly progress disclosures',
      'The Dwarka Expressway Maturation Timeline: 2026 to 2030 projections',
      'Escrow Accounts Explained: Why your cheques must never go to corporate accounts',
      'The NextMillion Score: A transparent deconstruction of our 6-layer methodology'
    ],
    sampleArticle: {
      title: 'Questions to Ask Before Booking a Gurgaon Home',
      subtitle: 'A practical checklist for checking paperwork, possession commitments, and true cost.',
      readTime: '6 min read',
      author: 'NextMillion Research Desk',
      sections: [
        {
          heading: '1. Beyond the Brochure Price: The Loading and Add-on Reality',
          paragraphs: [
            'In the Gurgaon market, the advertised "launch rate" per square foot is frequently calculated on super area, which often inflates the usable carpet area price by 30% to 45%. When purchasing, your contract must explicitly define carpet area in square meters and feet as mandated under Section 2(k) of the RERA Act.',
            'Furthermore, additional items—external development charges (EDC), infrastructure development charges (IDC), preferential location charges (PLC), club membership, meter installation, and advance maintenance deposits—can add between ₹1,800 to ₹3,500 per square foot to the headline figure.'
          ]
        },
        {
          heading: '2. Auditing the Escrow Account',
          paragraphs: [
            'Under Section 4(2)(l)(D) of RERA, seventy percent of all amounts realized from allottees must be deposited into a separate scheduled bank account to cover the cost of construction and land. Ask your developer for the official designated escrow account number.',
            'Never remit booking payments or installments into an unlinked operational account or subsidiary entity. Demand confirmation that your booking receipt references the RERA project registration code.'
          ]
        },
        {
          heading: '3. Scrutinising Structural and Civic Encumbrances',
          paragraphs: [
            'Before executing an agreement for sale, examine the title search report conducted by a financial institution or legal counsel. Ensure there are no pending disputes regarding right-of-way access roads, environmental clearance appeals at the National Green Tribunal (NGT), or municipal sewer and water connection delays.'
          ]
        }
      ]
    }
  },
  {
    id: 'issue-02',
    issueNumber: 'ISSUE 02',
    title: 'Beyond the Brochure',
    subtitle: 'Gurgaon Price Benchmarks & Reality Checks',
    coverBg: 'linear-gradient(155deg, #17221c 0%, #3d5a46 100%)',
    coverAccent: '#93c5a7',
    publishDate: 'Winter 2026',
    status: 'Preview',
    summary: 'A deep-dive into what average price per square foot metrics fail to reveal, rental yield distortions across luxury corridors, and builder delivery accountability metrics.',
    tableOfContents: [
      'What a Price per Square Foot Doesn’t Tell You',
      'The Rental Yield Mirage: Analyzing gross vs net yields after maintenance & vacancy',
      'Golf Course Extension vs Southern Peripheral Road: The next 5-year outlook',
      'The Investor’s Due Diligence Playbook: Avoiding off-plan speculative traps',
      'Right of Reply Case Studies: How builders respond to factual data audits'
    ],
    sampleArticle: {
      title: 'What a Price per Square Foot Doesn’t Tell You',
      subtitle: 'Learn which assumptions, exclusions, and micro-market comparisons deserve closer scrutiny.',
      readTime: '8 min read',
      author: 'NextMillion Advisory Team',
      sections: [
        {
          heading: '1. The Distortion of Asking vs. Transacted Benchmarks',
          paragraphs: [
            'Market portals consistently showcase asking prices that are 8% to 15% higher than registered conveyance deeds at the sub-registrar office. Builders publish rack rates to maintain brand prestige and appease existing buyers, yet private negotiations and indirect subvention schemes often disguise substantial real discounts.',
            'Our Pricing Pulse tracks lawful registered transaction deeds and verified ground broker checks, cutting through developer marketing claims.'
          ]
        },
        {
          heading: '2. The Infrastructure Lag Factor',
          paragraphs: [
            'A condominium may look ready, but if the local development authority has not yet laid the master stormwater drainage or completed the 24-meter sector road, residents face waterlogging and private tanker dependencies that erode capital appreciation.',
            'Always inspect the status of civic connections outside the boundary wall, not just the landscaped gardens inside.'
          ]
        }
      ]
    }
  }
];

