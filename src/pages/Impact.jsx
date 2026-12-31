import { useState } from 'react';
import { Link } from 'react-router-dom';

const projects = [
  {
    categories: ['women'],
    badge: 'Women & Girls',
    date: 'Umuahia South • Oct 2026',
    title: 'Vocational Skills & Micro-Grant Cohort',
    summary: '85 rural women graduated with tailoring equipment and cooperative seed capital.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDJ0FVFof8bog_mr8PzwNPXr7VeWoZeGx5-CZcMr-HyKTJ3zIFj2IkbX7efjS3zdcF_8D69Uhtm0qdpcFzACFyJxZmixQzcScuV5oLECRfN4XVgsz4qZYr6vmZP-JY4l7s-sRyY0Oq4Vge__u2O_2Cs5RJx3On8NPbxy1LEqiRVebTo7b3io-9pGSUcktcKSnoE-J-_5kb9Fnn7Z91ThqyZvv5S4qtvaW0LQjUb3K-2ZgxJy0xY7BtTInRL0_Njkm-RIo1F',
    meta: 'Umuahia South, Abia State • 85 Beneficiaries • Oct 2026',
    problem: 'Limited access to formal credit and marketable vocational tools kept rural mothers in informal, low-margin trading.',
    activities: 'Delivered 8-week tailoring and agribusiness workshops, formed 4 registered savings cooperatives, and disbursed starter kits.',
    partners: "Umuahia Women's Cooperative & Abia Civil Society Network",
  },
  {
    categories: ['environment'],
    badge: 'Environment',
    date: 'Isiala Ngwa • Sep 2026',
    title: 'Green Shield Reforestation Drive',
    summary: '1,500 indigenous saplings planted along vulnerable gully-erosion corridors.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOQhhwN85x3XlpV-R7paeh0kYrKY9Ky3oZ5Lz9xXkEUh1mIjIsGirtGDSxNRuFh04Q5lpCa1Nr7pF8APbHuqI_8q9xBZTRQHcF8opPc5gwXDEjwTh2sPKjEnY3yOkZ4V4x_9AbfanBk5b9-ioKoYzNf7zJiaZxi-oS4lAtH87j8K8xSpIYM8xxqwl850SBHXplXiT4k4gsgVe_i4u0NtD3UKZlUs3Mqeke3I8ehj1YxHyQEhMPc5VQDOyFaMXLPYmo',
    meta: 'Isiala Ngwa North • 1,500 Trees • Sep 2026',
    problem: 'Seasonal runoff and tree loss accelerated soil erosion near community access roads and farmlands.',
    activities: 'Mobilized 90 youth volunteers and local farmers to plant deep-rooted native species with community stewardship.',
    partners: 'GreenWatch NG & Isiala Ngwa Youth Council',
  },
  {
    categories: ['youth', 'gbv'],
    badge: 'Youth & GBV',
    date: 'Aba North • Sep 2026',
    title: 'Safe Schools & Youth Civic Forum',
    summary: '120 secondary school peer ambassadors trained on GBV prevention and leadership.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDjXT_QiRoCMunHDF7HSiwXQHepQq5B4ccRf_CODQNK4l-ueuWjGHlZ1MyetD6W8YdFfc08x5hiwDty_6TwMIsvxU2QHcuWMh6K7OlkVpX53ROX7jVc7D2PiDbAvRJFn9k6_tVy6czKMdLR7kL4QlwuIHHqE5dSZFXnjqYVgEva8zYZml3oXwvahDlujzdIGM9K9HYveUzl12ydDw0HjMUuoz6KIe1eB53omqT-GhjjIU9-6GCdeauTGmyZuzlc7R4Y',
    meta: 'Aba North, Abia State • 120 Ambassadors • Sep 2026',
    problem: 'Students lacked safe, confidential reporting channels for bullying and gender-based harassment.',
    activities: 'Conducted 6 school workshops, trained guidance counselors, and established anonymous safeguarding referral boxes.',
    partners: 'Umuahia Schools Network & SafeHer Initiative',
  },
  {
    categories: ['gbv'],
    badge: 'GBV Prevention',
    date: 'Bende LGA • Aug 2026',
    title: 'Community Legal Aid & VAPP Act Clinic',
    summary: '450 residents educated on survivor rights and connected to pro-bono legal counsel.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAkC7jsIfBb-lIM1NXyMuukDDTz7ZsXnzOEVqTPyY4M2E7PdWR5d5HDIU7KLsjURv4FSpFxvA6yvexNk7gz3WENz7cAsZayhZFtn-32k6ipz9nEO5LgIgQ3gj6zIFCPeH9WsT2hDibJjRwTm4F67wxZ0L1JC9NyPdUb86k1xjHTHDuqxpX4y7wcfv_hVorEIiXmV73f0-D8pOleY3KHYZvhItF_jrauiTzP1ermZYbt9A3Qy-WvFWsO179F7RQ',
    meta: 'Bende LGA • 450 Participants • Aug 2026',
    problem: 'Low awareness of the Violence Against Persons (Prohibition) Act prevented survivors from seeking legal protection.',
    activities: 'Hosted town-hall legal clinics with female lawyers and traditional leaders, distributing local-language rights guides.',
    partners: 'Nigerian Bar Association Abia Branch (Pro-Bono)',
  },
  {
    categories: ['communities'],
    badge: 'Communities',
    date: 'Ikwuano • Jul 2026',
    title: 'Inclusive Health & Clean Water Outreach',
    summary: '320 elderly residents and persons with disabilities received free screenings and WASH kits.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD0ny3b3DNcuU2gc9tTNFYr7toYP1viAlkklb4uZXfy5lwf4Wsnwv1W5aSW-A4NpQpnJag6_pjzCn5pgsUZUyLr9NJR2QLAVvprWynyuWxDZFC_WUwDXM3RJNlU1r_uKqGghrwAh7iEFJ2hzRU_ObnqTy4gBgVLjYf1tMjlJQ8rHFZluqwOdkXmLPVmRPyB_H_26cem_o4Rcqxh4Qk8Mz2KgPhoVb1cuRawPYpyq-qrxfyrZhUJFZeDMoyXOp80i4DVtCOvO6w',
    meta: 'Ikwuano LGA • 320 Beneficiaries • Jul 2026',
    problem: 'Mobility barriers prevented elderly and disabled residents from reaching distant primary health centers.',
    activities: 'Deployed mobile nurses, distributed water purification tablets, and fitted 18 mobility aids.',
    partners: 'Ikwuano Primary Health Board',
  },
];

const documents = [
  { title: 'PACEI 2025 Annual Impact & Audited Financial Report', type: 'Annual Report', date: 'Mar 2026', size: '2.4 MB', link: '/contact?subject=Annual+Report+PDF' },
  { title: 'Strengthening Local VAPP Act Implementation in Abia State', type: 'Policy Brief', date: 'Aug 2026', size: '860 KB', link: '/contact?subject=Policy+Brief+PDF' },
  { title: 'Community-Led Gully Erosion Mitigation in Southeastern Nigeria', type: 'Research Paper', date: 'Oct 2026', size: '1.7 MB', link: '/contact?subject=Research+Paper+PDF' },
];

export default function Impact() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [docFilter, setDocFilter] = useState('all');
  const [rsvped, setRsvped] = useState({});

  const filteredProjects = projects.filter((p) => {
    const matchesCat = filter === 'all' || p.categories.includes(filter);
    const q = search.toLowerCase();
    const matchesSearch = !q || `${p.title} ${p.summary} ${p.date} ${p.badge}`.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const filteredDocs = documents.filter((d) => docFilter === 'all' || d.type === docFilter);

  return (
    <>
      <section className="bg-forest text-on-forest py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-md text-on-primary-container mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-forest">Impact &amp; Reports</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance max-w-3xl">Verified Field Impact, Events &amp; Research Publications</h1>
          <p className="font-body text-body-lg text-on-forest/90 max-w-2xl mt-4 text-pretty">Explore completed community projects across Abia State, register for upcoming outreach events, and download our policy briefs and annual reports.</p>
        </div>
      </section>

      <section id="projects" className="py-section-sm lg:py-section-lg bg-surface-container-lowest border-b border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-8">
            <div><span className="font-label text-label-md text-leaf uppercase tracking-wider">Project Directory</span><h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">Field Projects &amp; Outcomes</h2></div>
            <div className="relative w-full lg:w-72">
              <span aria-hidden="true" className="material-symbols-outlined text-lg text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search location or project..." className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filter projects by pillar">
            {[{ id: 'all', label: 'All' }, { id: 'women', label: 'Women & Girls' }, { id: 'youth', label: 'Youth' }, { id: 'gbv', label: 'GBV Prevention' }, { id: 'environment', label: 'Environment' }, { id: 'communities', label: 'Communities' }].map((btn) => (
              <button key={btn.id} type="button" onClick={() => setFilter(btn.id)} className={`px-4 py-1.5 rounded-full font-label text-label-md ${filter === btn.id ? 'bg-forest text-on-forest' : 'bg-surface-container-low text-on-surface hover:bg-secondary-container'}`}>{btn.label}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredProjects.map((p) => (
              <article key={p.title} className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col hover:border-leaf transition-colors">
                <img src={p.img} alt={p.title} className="aspect-video w-full object-cover" />
                <div className="p-gutter-lg flex flex-col flex-1 gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">{p.badge}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">{p.date}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{p.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant flex-1">{p.summary}</p>
                  <button type="button" onClick={() => setSelectedProject(p)} className="self-start inline-flex items-center gap-1 font-label text-label-md text-forest hover:text-leaf mt-2">
                    <span>Inspect Project Details</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="font-display text-headline-lg text-on-surface">Upcoming Events</h2>
            <div className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-4">
              {[{ id: 'summit', month: 'Jan', day: '18', title: "Abia Women's Climate Resilience Summit", meta: 'Umuahia Civic Hall • 10:00 AM WAT' }, { id: 'bootcamp', month: 'Feb', day: '06', title: 'Youth Digital & Civic Leadership Bootcamp', meta: 'Aba Innovation Hub • 9:30 AM WAT' }].map((ev, i) => (
                <div key={ev.id} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${i === 0 ? 'pb-4 border-b border-outline-variant' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-md bg-forest text-on-forest flex flex-col items-center justify-center shrink-0">
                      <span className="font-label text-label-sm uppercase">{ev.month}</span>
                      <span className="font-display text-title-lg tabular-nums leading-none">{ev.day}</span>
                    </div>
                    <div><h3 className="font-title text-title-md text-on-surface">{ev.title}</h3><p className="font-body text-body-sm text-on-surface-variant">{ev.meta}</p></div>
                  </div>
                  <button type="button" onClick={() => setRsvped((prev) => ({ ...prev, [ev.id]: true }))} className={`px-4 py-2 rounded font-label text-label-md shrink-0 ${rsvped[ev.id] ? 'bg-secondary-container text-on-secondary-container' : 'bg-gold text-on-gold hover:bg-gold-hover'}`}>{rsvped[ev.id] ? 'Registered ✓' : 'RSVP / Register'}</button>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="font-display text-headline-lg text-on-surface">Latest News &amp; Press Releases</h2>
            <div className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-4">
              <article className="pb-4 border-b border-outline-variant">
                <span className="font-mono text-mono-sm text-leaf">Nov 12, 2026 • Press Release</span>
                <h3 className="font-title text-title-md text-on-surface mt-1">PACEI Expands Safe Schools Network to 12 Additional Wards</h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">New school-counselor training partnerships strengthen early GBV prevention across Abia Central.</p>
              </article>
              <article>
                <span className="font-mono text-mono-sm text-leaf">Oct 24, 2026 • Field Recap</span>
                <h3 className="font-title text-title-md text-on-surface mt-1">2026 Tree Planting Coalition Surpasses 6,400 Saplings</h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">Community youth stewards achieved an 89% sapling survival rate across five erosion-prone corridors.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="research" className="py-section-sm lg:py-section-lg bg-surface-container-low border-t border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div><span className="font-label text-label-md text-leaf uppercase tracking-wider">Evidence &amp; Transparency</span><h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">Research &amp; Publications Hub</h2></div>
            <div className="flex flex-wrap gap-2">
              {['all', 'Annual Report', 'Policy Brief', 'Research Paper'].map((t) => (
                <button key={t} type="button" onClick={() => setDocFilter(t)} className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${docFilter === t ? 'bg-forest text-on-forest' : 'bg-surface-container-lowest border border-outline-variant text-on-surface'}`}>{t === 'all' ? 'All' : t}</button>
              ))}
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-md border border-outline-variant overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-md text-on-surface">
                  <th className="py-3.5 px-4">Publication Title</th><th className="py-3.5 px-4">Type</th><th className="py-3.5 px-4">Published</th><th className="py-3.5 px-4">Size</th><th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                {filteredDocs.map((d) => (
                  <tr key={d.title}>
                    <td className="py-3.5 px-4 font-title text-on-surface">{d.title}</td>
                    <td className="py-3.5 px-4"><span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">{d.type}</span></td>
                    <td className="py-3.5 px-4 tabular-nums text-on-surface-variant">{d.date}</td>
                    <td className="py-3.5 px-4 font-mono text-mono-sm text-on-surface-variant">{d.size}</td>
                    <td className="py-3.5 px-4 text-right"><Link to={d.link} className="inline-flex items-center gap-1 font-label text-label-md text-forest hover:text-leaf"><span>Download PDF</span><span className="material-symbols-outlined text-base" aria-hidden="true">download</span></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-scrim/60" onClick={() => setSelectedProject(null)} />
          <div role="dialog" aria-modal="true" className="relative bg-surface-container-lowest rounded-lg border border-outline-variant shadow-xl max-w-xl w-full p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-4">
              <div><h3 className="font-headline text-headline-md text-on-surface">{selectedProject.title}</h3><p className="font-mono text-mono-sm text-leaf mt-1">{selectedProject.meta}</p></div>
              <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container"><span className="material-symbols-outlined text-xl" aria-hidden="true">close</span></button>
            </div>
            <div className="flex flex-col gap-3 font-body text-body-md text-on-surface-variant">
              <p><strong className="text-on-surface">Problem Addressed:</strong> {selectedProject.problem}</p>
              <p><strong className="text-on-surface">Activities Performed:</strong> {selectedProject.activities}</p>
              <p><strong className="text-on-surface">Partner Credits:</strong> {selectedProject.partners}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
