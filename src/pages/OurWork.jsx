import { Link } from 'react-router-dom';

const pillars = [
  {
    id: 'women-girls',
    label: 'Pillar 01',
    title: 'Women & Girls Empowerment',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDJ0FVFof8bog_mr8PzwNPXr7VeWoZeGx5-CZcMr-HyKTJ3zIFj2IkbX7efjS3zdcF_8D69Uhtm0qdpcFzACFyJxZmixQzcScuV5oLECRfN4XVgsz4qZYr6vmZP-JY4l7s-sRyY0Oq4Vge__u2O_2Cs5RJx3On8NPbxy1LEqiRVebTo7b3io-9pGSUcktcKSnoE-J-_5kb9Fnn7Z91ThqyZvv5S4qtvaW0LQjUb3K-2ZgxJy0xY7BtTInRL0_Njkm-RIo1F',
    alt: 'Nigerian women in a vocational tailoring and agribusiness training cohort',
    challenge: 'Rural women and adolescent girls in Abia State face disproportionate barriers to capital, land rights, and menstrual health resources, limiting household stability.',
    interventions: [
      'Vocational skills cohorts in tailoring, food processing, and climate-smart agribusiness',
      'Menstrual hygiene management (MHM) workshops and reusable kit distribution in secondary schools',
      'Cooperative savings groups and seed micro-grants for female-headed households',
    ],
    beneficiaries: 'Rural women, market traders, and school-age girls across Umuahia South, Bende, and Arochukwu.',
    stat: '1,420+',
    statLabel: 'Women & girls equipped',
    filterLink: '/impact?pillar=women-girls',
    bg: 'bg-surface-container-lowest',
    reverse: false,
  },
  {
    id: 'youth',
    label: 'Pillar 02',
    title: 'Youth Development',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDjXT_QiRoCMunHDF7HSiwXQHepQq5B4ccRf_CODQNK4l-ueuWjGHlZ1MyetD6W8YdFfc08x5hiwDty_6TwMIsvxU2QHcuWMh6K7OlkVpX53ROX7jVc7D2PiDbAvRJFn9k6_tVy6czKMdLR7kL4QlwuIHHqE5dSZFXnjqYVgEva8zYZml3oXwvahDlujzdIGM9K9HYveUzl12ydDw0HjMUuoz6KIe1eB53omqT-GhjjIU9-6GCdeauTGmyZuzlc7R4Y',
    alt: 'Nigerian youth participating in a civic leadership and digital literacy workshop',
    challenge: 'High youth underemployment and limited access to practical digital and civic leadership training leave young Nigerians vulnerable to economic stagnation.',
    interventions: [
      'Digital literacy and entrepreneurship bootcamps for out-of-school and university youth',
      'Civic leadership fellowships and peer-mentorship clubs across secondary schools',
      'Career readiness clinics connecting trainees with local artisans and SMEs',
    ],
    beneficiaries: 'Marginalized youth ages 15–29 in Aba North, Aba South, and Umuahia.',
    stat: '2,150+',
    statLabel: 'Youth trained & mentored',
    filterLink: '/impact?pillar=youth',
    bg: 'bg-surface',
    reverse: true,
  },
  {
    id: 'gbv',
    label: 'Pillar 03',
    title: 'Human Rights & GBV Prevention',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAkC7jsIfBb-lIM1NXyMuukDDTz7ZsXnzOEVqTPyY4M2E7PdWR5d5HDIU7KLsjURv4FSpFxvA6yvexNk7gz3WENz7cAsZayhZFtn-32k6ipz9nEO5LgIgQ3gj6zIFCPeH9WsT2hDibJjRwTm4F67wxZ0L1JC9NyPdUb86k1xjHTHDuqxpX4y7wcfv_hVorEIiXmV73f0-D8pOleY3KHYZvhItF_jrauiTzP1ermZYbt9A3Qy-WvFWsO179F7RQ',
    alt: 'Community human rights and GBV prevention advocacy workshop in Abia State',
    challenge: 'Survivors of gender-based violence and harmful traditional practices often lack confidential medical, psychosocial, and legal referral pathways.',
    interventions: [
      'Survivor-centered legal aid referrals and confidential psychosocial support coordination',
      "Community dialogues with traditional rulers, faith leaders, and men's networks",
      'VAPP Act awareness campaigns and school safeguarding ambassador training',
    ],
    beneficiaries: 'Survivors of GBV, adolescent girls, and community gatekeepers across Abia State.',
    stat: '18',
    statLabel: 'Active community referral desks',
    filterLink: '/impact?pillar=gbv',
    bg: 'bg-surface-container-lowest',
    reverse: false,
  },
  {
    id: 'environment',
    label: 'Pillar 04',
    title: 'Environment & Climate Action',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOQhhwN85x3XlpV-R7paeh0kYrKY9Ky3oZ5Lz9xXkEUh1mIjIsGirtGDSxNRuFh04Q5lpCa1Nr7pF8APbHuqI_8q9xBZTRQHcF8opPc5gwXDEjwTh2sPKjEnY3yOkZ4V4x_9AbfanBk5b9-ioKoYzNf7zJiaZxi-oS4lAtH87j8K8xSpIYM8xxqwl850SBHXplXiT4k4gsgVe_i4u0NtD3UKZlUs3Mqeke3I8ehj1YxHyQEhMPc5VQDOyFaMXLPYmo',
    alt: 'Youth volunteers planting indigenous tree saplings in Isiala Ngwa',
    challenge: 'Deforestation, severe gully erosion, and erratic rainfall threaten farmland, homes, and biodiversity in southeastern Nigeria.',
    interventions: [
      'Indigenous tree planting and community-stewarded erosion-buffer corridors',
      'Plastic waste upcycling drives and clean-cooking energy sensitization',
      'Climate-resilient farming workshops for smallholder rural farmers',
    ],
    beneficiaries: 'Smallholder farmers, school eco-clubs, and erosion-prone communities in Isiala Ngwa & Ikwuano.',
    stat: '6,400+',
    statLabel: 'Indigenous trees planted',
    filterLink: '/impact?pillar=environment',
    bg: 'bg-surface',
    reverse: true,
  },
  {
    id: 'communities',
    label: 'Pillar 05',
    title: 'Inclusive & Sustainable Communities',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD0ny3b3DNcuU2gc9tTNFYr7toYP1viAlkklb4uZXfy5lwf4Wsnwv1W5aSW-A4NpQpnJag6_pjzCn5pgsUZUyLr9NJR2QLAVvprWynyuWxDZFC_WUwDXM3RJNlU1r_uKqGghrwAh7iEFJ2hzRU_ObnqTy4gBgVLjYf1tMjlJQ8rHFZluqwOdkXmLPVmRPyB_H_26cem_o4Rcqxh4Qk8Mz2KgPhoVb1cuRawPYpyq-qrxfyrZhUJFZeDMoyXOp80i4DVtCOvO6w',
    alt: 'Inclusive rural community health and clean water outreach in Abia State',
    challenge: 'Persons with disabilities, elderly residents, and remote wards are frequently excluded from primary healthcare, clean water, and civic participation.',
    interventions: [
      'Mobile primary health screenings and accessible WASH (water, sanitation, hygiene) drives',
      'Disability-inclusion audits and assistive device referrals with local health centers',
      'Participatory town halls connecting marginalized residents with local government officials',
    ],
    beneficiaries: 'Persons with disabilities, elderly citizens, and underserved rural wards across Abia State.',
    stat: '42',
    statLabel: 'Communities served equitably',
    filterLink: '/impact?pillar=communities',
    bg: 'bg-surface-container-lowest',
    reverse: false,
  },
];

export default function OurWork() {
  return (
    <>
      <section className="bg-forest text-on-forest py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-md text-on-primary-container mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-forest">Our Work</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance max-w-3xl">Five Integrated Pillars for Community &amp; Ecological Resilience</h1>
          <p className="font-body text-body-lg text-on-forest/90 max-w-2xl mt-4 text-pretty">Each pillar combines grassroots engagement, targeted research, and measurable outcomes across Abia State and Nigeria.</p>
        </div>
      </section>
      <nav aria-label="Program Pillars" className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-3 flex flex-wrap items-center gap-2">
          <a href="#women-girls" className="px-3.5 py-1.5 rounded-full bg-forest text-on-forest font-label text-label-md">1. Women &amp; Girls</a>
          <a href="#youth" className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-leaf font-label text-label-md">2. Youth Development</a>
          <a href="#gbv" className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-leaf font-label text-label-md">3. Human Rights &amp; GBV</a>
          <a href="#environment" className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-leaf font-label text-label-md">4. Environment &amp; Climate</a>
          <a href="#communities" className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-leaf font-label text-label-md">5. Inclusive Communities</a>
        </div>
      </nav>
      {pillars.map((p, idx) => (
        <section key={p.id} id={p.id} className={`py-section-sm lg:py-section-lg ${p.bg} ${idx < pillars.length - 1 ? 'border-b border-outline-variant/60' : ''}`}>
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className={`lg:col-span-6 ${p.reverse ? 'lg:order-2' : ''}`}>
              <img src={p.img} alt={p.alt} className="w-full aspect-[4/3] object-cover rounded-lg border border-outline-variant" />
            </div>
            <div className={`lg:col-span-6 flex flex-col gap-gutter-md ${p.reverse ? 'lg:order-1' : ''}`}>
              <span className="font-label text-label-md text-leaf uppercase tracking-wider">{p.label}</span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">{p.title}</h2>
              <p className="font-body text-body-md text-on-surface-variant"><strong>The Challenge:</strong> {p.challenge}</p>
              <div>
                <h3 className="font-title text-title-md text-on-surface mb-2">PACEI's Interventions</h3>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant">
                  {p.interventions.map((item) => (<li key={item}>{item}</li>))}
                </ul>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant"><strong>Target Beneficiaries:</strong> {p.beneficiaries}</p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant">
                <div className="bg-secondary-container px-4 py-2 rounded-md">
                  <span className="font-display text-headline-md text-forest tabular-nums">{p.stat}</span>
                  <span className="block font-label text-label-sm text-on-secondary-container">{p.statLabel}</span>
                </div>
                <Link to={p.filterLink} className="inline-flex items-center gap-1.5 font-label text-label-lg text-forest hover:text-leaf">
                  <span>View Filtered Projects</span>
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
