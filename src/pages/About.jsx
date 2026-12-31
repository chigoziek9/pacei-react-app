import { useState } from 'react';
import { Link } from 'react-router-dom';

const leadership = [
  {
    name: 'Adaora Nwosu',
    role: 'Executive Director',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDAaNLs4MWoky3Eq2dVjRm_tf09fmAHke9rt6qCrI_yDRvuJuIrvvkw9UMxjPgsGZkrYBaPX-7KX9TirrXZugX5djMA9U1wWnEIuw-fHFo7fpwcNx6fx0A2qZpsgm47J5pAbejcl6Jvsty4c-oao54W2TcSEl90eRqbDIBtes4HfL6WTm4MNEmWIEXaq1OuCua_BRztZf7vI5V6u4XtsP5yXbTKIY4UWIpB06JRY2SkDjgfJSMlpVqQIAfwG70',
    summary: 'Leads strategic partnerships, donor accountability, and grassroots advocacy across Abia State with 12 years in public health and gender justice.',
    bio: "Adaora Nwosu holds an MSc in Development Studies and has spent 12 years leading community health, women's economic empowerment, and civic advocacy initiatives across southeastern Nigeria. Prior to founding PACEI, she coordinated rural maternal health coalitions in Abia and Imo States.",
  },
  {
    name: 'Chinedu Okafor',
    role: 'Director of Programs & Research',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDk5WTCF4bFq9afOmUd3-h6o4EbOc0N0F5xoixeDdWDc4Uz5-oLSm6XJp0z2Uwtz9CuJapjU_w9QH0QSSE1NFpVQgOPkALZGZImqNoVQU5yRkOeYRmtDG5wqJHQD9GeiQ9KPZrzG2745z5xVgvCYNEWA8YFAN_LRkpfzZGJ3Xnxfbu9QhU4OUudmR5q9J2RrDOnAkpnQPoHATjxX-Xxlh9cRCD4NrAnbW-t5mCSHG5i0Rj5lnWRSiCW-D8Xcw',
    summary: 'Oversees field operations, monitoring & evaluation, and environmental resilience projects across all five PACEI program pillars.',
    bio: 'Chinedu Okafor is an environmental scientist and community development practitioner specializing in participatory research, youth leadership ecosystems, and climate adaptation in the Niger Delta and Abia State.',
  },
];

const board = [
  {
    name: 'Dr. Ngozi Eze',
    role: 'Chair, Board of Trustees',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC7_ocTjYWRdU-owvuCIMCXWjau30Al5fqyaKJXHusD8R8JGixrZxOYEnik-J7vKaCJb2CMuXPY4pkHY6YlQUy0V_3JyJ0Vq8g-qEzDOpnO8iSmz5xTVhri9RoLJL5QTzEevrj2Wgm5sO4ePXQMyKVP4eh9CVBThJnS93MuDPU6cWHApKEun7Ym07Lgk8hcA5JeArmSVaLPMovS5i4lB_8WZPqYdPXhKxbyWg-RZklTKvHNzbcJQyuWVWHb',
    summary: "Former university dean and public policy advisor guiding PACEI's institutional governance, safeguarding oversight, and academic research.",
    bio: 'Dr. Ngozi Eze brings over 25 years of leadership in higher education, rural sociology, and civil society governance, ensuring PACEI meets international grantmaking and ethical standards.',
  },
  {
    name: 'Barr. Emeka Ibe',
    role: 'Trustee, Legal & Compliance',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCsf1QoIwnYLc7qpWI7qoYRNUSkzItA_mipzZGRtaQJyTvYNGHtVxlDw3SQVAFfLipBi6WxxBamMDQDorG7-uJPEj_LhjcFjSEOemyDi4AWJP6M858vYuZt5BVKj41wMfKwc6KTaNnYViJgXPtVOGHu_3_NKE9faq5_OKg7MsLcQUlE8knFglH8KVSwIB-PME3klojb1vTT7rzDXfWIN3-k0EYMVmk4A7aI3sZqdaTydPuBEqOeRsKE3WkHqyY',
    summary: 'Human rights counsel advising on Nigerian non-profit compliance, survivor legal aid protocols, and child & adult safeguarding.',
    bio: "Barrister Emeka Ibe practices constitutional and human rights law in Abia State, providing pro-bono oversight on PACEI's GBV legal referral partnerships and CAC statutory filings.",
  },
];

export default function About() {
  const [selectedBio, setSelectedBio] = useState(null);

  const renderPersonCard = (person) => (
    <article key={person.name} className="bg-surface rounded-md border border-outline-variant p-gutter-lg flex flex-col sm:flex-row gap-gutter-md items-start">
      <img src={person.img} alt={`Portrait of ${person.name}, ${person.role}`} className="w-24 h-24 rounded-md object-cover shrink-0 border border-outline-variant" />
      <div className="flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-title text-title-lg text-on-surface">{person.name}</h4>
            <p className="font-label text-label-md text-leaf">{person.role}</p>
          </div>
          <a href="#linkedin" aria-label={`${person.name} LinkedIn`} className="text-on-surface-variant hover:text-forest">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
          </a>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">{person.summary}</p>
        <button type="button" onClick={() => setSelectedBio(person)} className="self-start font-label text-label-md text-forest hover:text-leaf mt-1">Read full bio →</button>
      </div>
    </article>
  );

  return (
    <>
      <section className="bg-forest text-on-forest py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-md text-on-primary-container mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-forest">About Us</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance max-w-3xl">Accountable Grassroots Leadership in Abia State and Beyond</h1>
          <p className="font-body text-body-lg text-on-forest/90 max-w-2xl mt-4 text-pretty">Built for transparency, local ownership, and measurable human and environmental impact—trusted by community elders, youth networks, and institutional grantmakers.</p>
        </div>
      </section>

      <section id="story" className="py-section-sm lg:py-section-lg bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-leaf uppercase tracking-wider">Our Story</span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">Closing Grassroots Gaps Through Local Partnership</h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">Founded in 2021 in Umuahia, Abia State, the Pact for Community and Environmental Impact (PACEI) emerged in response to two overlapping realities: rural women and youth facing systemic economic exclusion and gender-based vulnerability, alongside accelerating gully erosion and climate stress across southeastern Nigeria.</p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">Rather than delivering one-off charity drops, PACEI builds enduring community capacity—combining field research with local advocacy and practical livelihood, legal, and ecological interventions.</p>
          </div>
          <div className="lg:col-span-6 bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg">
            <h3 className="font-headline text-title-lg text-forest mb-6">Key Milestones</h3>
            <ol className="flex flex-col gap-5 border-l-2 border-leaf/40 pl-5">
              <li><span className="font-mono text-mono-sm text-leaf">2021</span><h4 className="font-title text-title-md text-on-surface mt-0.5">PACEI Founded in Umuahia</h4><p className="font-body text-body-sm text-on-surface-variant">Launched baseline community needs assessments across 6 rural wards in Abia State.</p></li>
              <li><span className="font-mono text-mono-sm text-leaf">2022</span><h4 className="font-title text-title-md text-on-surface mt-0.5">First Rural Women &amp; Climate Outreach</h4><p className="font-body text-body-sm text-on-surface-variant">Trained 140 women in cooperative agribusiness and planted our first 800 erosion-control trees.</p></li>
              <li><span className="font-mono text-mono-sm text-leaf">2023</span><h4 className="font-title text-title-md text-on-surface mt-0.5">CAC Incorporation &amp; Safe Schools Pact</h4><p className="font-body text-body-sm text-on-surface-variant">Formalized non-profit governance (IT/184920) and established survivor-centered GBV referral desks.</p></li>
              <li><span className="font-mono text-mono-sm text-leaf">2025–2026</span><h4 className="font-title text-title-md text-on-surface mt-0.5">42+ Communities &amp; 18,400+ Lives Reached</h4><p className="font-body text-body-sm text-on-surface-variant">Expanded active volunteer chapters across Abia North, Central, and South senatorial zones.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg mb-12">
            <article className="bg-forest text-on-forest rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded bg-gold text-on-gold flex items-center justify-center"><span className="material-symbols-outlined text-2xl" aria-hidden="true">flag</span></div>
              <h2 className="font-headline text-headline-md text-on-forest">Our Mission</h2>
              <p className="font-body text-body-lg text-on-forest/90 text-pretty">To empower marginalized women, youth, and communities in Nigeria through evidence-based advocacy, inclusive health and rights protection, and sustainable environmental action.</p>
            </article>
            <article className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-xl flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded bg-secondary-container text-leaf flex items-center justify-center"><span className="material-symbols-outlined text-2xl" aria-hidden="true">visibility</span></div>
              <h2 className="font-headline text-headline-md text-on-surface">Our Vision</h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">A resilient, equitable, and climate-secure Nigeria where every person—regardless of gender, age, or ability—lives with dignity, safety, and opportunity.</p>
            </article>
          </div>
          <h3 className="font-headline text-headline-md text-on-surface text-center mb-8">Our Core Values</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            {[
              { icon: 'diversity_3', title: 'Inclusivity', text: 'Centering women, youth, and persons with disabilities in every decision.' },
              { icon: 'verified_user', title: 'Accountability', text: 'Transparent stewardship of donor funds and community trust.' },
              { icon: 'eco', title: 'Sustainability', text: 'Solutions built to endure ecologically and economically.' },
              { icon: 'balance', title: 'Equity', text: 'Fair access to justice, healthcare, and economic opportunity.' },
              { icon: 'biotech', title: 'Evidence-Based', text: 'Field data guides every policy brief and outreach project.' },
            ].map((v, i) => (
              <div key={v.title} className={`${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''} bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-2`}>
                <span className="material-symbols-outlined text-2xl text-leaf" aria-hidden="true">{v.icon}</span>
                <h4 className="font-title text-title-md text-on-surface">{v.title}</h4>
                <p className="font-body text-body-sm text-on-surface-variant">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="py-section-sm lg:py-section-lg bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md text-leaf uppercase tracking-wider">People</span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">Executive Leadership &amp; Board of Trustees</h2>
          </div>
          <h3 className="font-title text-title-lg text-forest mb-5">Executive Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg mb-12">{leadership.map(renderPersonCard)}</div>
          <h3 className="font-title text-title-lg text-forest mb-5">Board of Trustees</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">{board.map(renderPersonCard)}</div>
        </div>
      </section>

      <section id="governance" className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-leaf uppercase tracking-wider">Due Diligence &amp; Compliance</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Governance &amp; Legal Registration</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">PACEI operates as an Incorporated Trustee under the Companies and Allied Matters Act (CAMA) of Nigeria, maintaining strict financial controls and zero-tolerance safeguarding policies.</p>
              <div className="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center justify-between"><span className="font-label text-label-md text-on-surface-variant">CAC Registration</span><span className="font-mono text-mono-sm text-forest font-bold">IT/184920</span></div>
                <div className="flex items-center justify-between"><span className="font-label text-label-md text-on-surface-variant">Legal Status</span><span className="font-body text-body-sm text-on-surface">Non-Profit Incorporated Trustees</span></div>
                <div className="flex items-center justify-between"><span className="font-label text-label-md text-on-surface-variant">Operating Jurisdiction</span><span className="font-body text-body-sm text-on-surface">Abia State &amp; Federal Republic of Nigeria</span></div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h3 className="font-title text-title-lg text-on-surface">Governance &amp; Policy Documents</h3>
              {[
                { icon: 'description', title: 'Child & Vulnerable Adult Safeguarding Policy', meta: 'PDF • Updated Jan 2026 • 420 KB' },
                { icon: 'gavel', title: 'Code of Conduct & Anti-Fraud Policy', meta: 'PDF • Updated Jan 2026 • 310 KB' },
                { icon: 'summarize', title: '2025 Annual Financial & Activity Summary', meta: 'PDF • Audited Mar 2026 • 1.2 MB' },
              ].map((doc) => (
                <div key={doc.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-gutter-md rounded-md border border-outline-variant bg-surface">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-forest" aria-hidden="true">{doc.icon}</span>
                    <div><p className="font-title text-title-md text-on-surface">{doc.title}</p><p className="font-mono text-mono-sm text-on-surface-variant">{doc.meta}</p></div>
                  </div>
                  <Link to="/contact?subject=Governance+Documents" className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest font-label text-label-md text-forest hover:border-leaf hover:bg-secondary-container shrink-0">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">download</span><span>Request PDF</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedBio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-scrim/60" onClick={() => setSelectedBio(null)} />
          <div role="dialog" aria-modal="true" className="relative bg-surface-container-lowest rounded-lg border border-outline-variant shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-4">
              <div><h3 className="font-headline text-headline-md text-on-surface">{selectedBio.name}</h3><p className="font-label text-label-md text-leaf">{selectedBio.role}</p></div>
              <button type="button" onClick={() => setSelectedBio(null)} aria-label="Close biography" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container"><span className="material-symbols-outlined text-xl" aria-hidden="true">close</span></button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{selectedBio.bio}</p>
          </div>
        </div>
      )}
    </>
  );
}
