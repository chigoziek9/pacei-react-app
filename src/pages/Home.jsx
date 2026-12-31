import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const metricsData = [
  { target: 42, suffix: '+', label: 'Communities Reached' },
  { target: 18400, suffix: '+', label: 'Beneficiaries Empowered' },
  { target: 64, suffix: '', label: 'Projects Completed' },
  { target: 310, suffix: '+', label: 'Active Volunteers' },
];

export default function Home() {
  const [counts, setCounts] = useState(metricsData.map((m) => m.target));
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const metricsRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !metricsRef.current || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1200;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(metricsData.map((m) => Math.floor(eased * m.target)));
            if (progress < 1) requestAnimationFrame(step);
            else setCounts(metricsData.map((m) => m.target));
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email || !e.target.checkValidity()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <section className="relative bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrBHagqcWVCwxVEXl-fDfUA271LB-Tc6pIjEUVxL9viGGPq0ZRm3ciCYXtemiMixoJQsR7Rz3vexS85tNccVsApioQl-WNKhWRzwBprYDVtKRDnUqQ7z-TpEVhHP5VQx65FwU3ycb1rc_7rynkllBZE6vCH2X2QlL3TXpIro2JRSq0GZNAHATdtgPFvMp94U8W5pPZBe5OJe0XNIzlo9Bt_QC2WDaq4wCM8MHuZdUIaI-yzOR42_lNTCil27CyHn"
            alt="Community members, women, and youth gathered outdoors in Abia State for a PACEI grassroots empowerment initiative"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/80 to-forest/45" />
        </div>
        <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-20 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-gutter-lg">
            <span className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-on-forest/15 text-on-primary-container font-label text-label-md border border-on-primary-container/25">
              <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
              <span>Pact for Community and Environmental Impact • Abia State, Nigeria</span>
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance">
              Empowering People, Protecting the Environment, Building Inclusive Communities.
            </h1>
            <p className="font-body text-body-lg text-on-forest/90 text-pretty max-w-xl">
              PACEI partners directly with rural and urban communities across Nigeria to address urgent health, environmental, and social justice challenges for women, youth, and marginalized populations.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <Link to="/get-involved#donate" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-gold text-on-gold font-label text-label-lg hover:bg-gold-hover transition-colors duration-state-change">Donate Now</Link>
              <a href="#focus-areas" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border-2 border-on-forest text-on-forest font-label text-label-lg hover:bg-on-forest hover:text-forest transition-colors duration-state-change">Explore Our Work</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-surface-container-lowest border-b border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBzif-btSsejECyCKXe7wL5kYoEiSkHSw_TNEY1gMvuN3ReQjPHDv-eYU1kANODinobLQRD3TGgqXZmyXLxrbRX3UzE4ZzzOsnGtrd6wqU_bJ7MNMYQESPbsAv9kSB10m8LgozxrgQ-zzrh_1G0mzRhvnRL2Oe3luYxc_qQmZDaxT7sptN25h-CsxhmHs9NCkT-TUcP3OLMmMM030CqBz7rNvEu4BobiAmrBAeIbdO9I4GcuY7o4_y41NMd"
                  alt="PACEI field coordinators listening to local women and elders during a community consultation in Abia State"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:pl-gutter-lg">
              <span className="font-label text-label-md text-leaf uppercase tracking-wider">Who We Are</span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">Grassroots Action Grounded in Evidence and Local Trust</h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Every program we deliver in Abia State and across Nigeria follows a disciplined three-part methodology: <strong className="text-on-surface">Research</strong> to uncover root causes, <strong className="text-on-surface">Advocacy</strong> to shift local policy and protective norms, and <strong className="text-on-surface">Community Engagement</strong> to co-design lasting solutions alongside the people most affected.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md py-3 border-y border-outline-variant/70 my-1">
                <div><span className="block font-title text-title-md text-forest">Research</span><span className="font-body text-body-sm text-on-surface-variant">Community data</span></div>
                <div><span className="block font-title text-title-md text-forest">Advocacy</span><span className="font-body text-body-sm text-on-surface-variant">Policy &amp; rights</span></div>
                <div><span className="block font-title text-title-md text-forest">Engagement</span><span className="font-body text-body-sm text-on-surface-variant">Local co-design</span></div>
              </div>
              <div className="pt-1">
                <Link to="/about" className="inline-flex items-center gap-1.5 font-label text-label-lg text-forest hover:text-leaf transition-colors duration-state-change">
                  <span>Read Our Storyyyyy</span>
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="focus-areas" className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="max-w-2xl mx-auto text-center mb-12 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-leaf uppercase tracking-wider">Our Five Pillars</span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">Focused Interventions for Lasting Change</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">Each program pillar addresses interconnected barriers to health, safety, livelihoods, and climate resilience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
            <Link to="/our-work#women-girls" className="lg:col-span-2 group bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-leaf hover:shadow-md hover:-translate-y-0.5 transition-all duration-surface-enter">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-leaf flex items-center justify-center group-hover:bg-leaf group-hover:text-on-leaf transition-colors duration-state-change">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM6 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" /><path strokeLinecap="round" strokeLinejoin="round" d="M18 8h3m-1.5-1.5v3" /></svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-forest">Women &amp; Girls Empowerment</h3>
              <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Vocational training, menstrual health education, and micro-enterprise support for rural women and adolescent girls.</p>
              <div className="inline-flex items-center gap-1 font-label text-label-lg text-forest group-hover:text-leaf"><span>Learn More</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></div>
            </Link>
            <Link to="/our-work#youth" className="lg:col-span-2 group bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-leaf hover:shadow-md hover:-translate-y-0.5 transition-all duration-surface-enter">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-leaf flex items-center justify-center group-hover:bg-leaf group-hover:text-on-leaf transition-colors duration-state-change">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3 2 8l10 5 10-5-10-5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 10.5V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-5.5" /></svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-forest">Youth Development</h3>
              <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Digital literacy, civic leadership fellowships, and career mentorship preparing young people for dignified work.</p>
              <div className="inline-flex items-center gap-1 font-label text-label-lg text-forest group-hover:text-leaf"><span>Learn More</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></div>
            </Link>
            <Link to="/our-work#gbv" className="lg:col-span-2 group bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-leaf hover:shadow-md hover:-translate-y-0.5 transition-all duration-surface-enter">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-leaf flex items-center justify-center group-hover:bg-leaf group-hover:text-on-leaf transition-colors duration-state-change">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z" /><path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 2 2 3.5-4" /></svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-forest">Human Rights &amp; GBV Prevention</h3>
              <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Survivor-centered referral pathways, legal aid advocacy, and community sensitization to end gender-based violence.</p>
              <div className="inline-flex items-center gap-1 font-label text-label-lg text-forest group-hover:text-leaf"><span>Learn More</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></div>
            </Link>
            <Link to="/our-work#environment" className="lg:col-span-2 lg:col-start-2 group bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-leaf hover:shadow-md hover:-translate-y-0.5 transition-all duration-surface-enter">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-leaf flex items-center justify-center group-hover:bg-leaf group-hover:text-on-leaf transition-colors duration-state-change">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21V11m0 0C12 6.5 16.5 4 20 4c0 4.5-3.5 7-8 7zm0 0C12 7.5 8 5 4 5c0 4 3 6 8 6z" /></svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-forest">Environment &amp; Climate Action</h3>
              <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Community reforestation, erosion control awareness, and clean-energy education protecting local ecosystems.</p>
              <div className="inline-flex items-center gap-1 font-label text-label-lg text-forest group-hover:text-leaf"><span>Learn More</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></div>
            </Link>
            <Link to="/our-work#communities" className="md:col-span-2 lg:col-span-2 lg:col-start-4 group bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-leaf hover:shadow-md hover:-translate-y-0.5 transition-all duration-surface-enter">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-leaf flex items-center justify-center group-hover:bg-leaf group-hover:text-on-leaf transition-colors duration-state-change">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z" /></svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-forest">Inclusive &amp; Sustainable Communities</h3>
              <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Accessible health outreach, disability inclusion, and clean water initiatives ensuring no household is left behind.</p>
              <div className="inline-flex items-center gap-1 font-label text-label-lg text-forest group-hover:text-leaf"><span>Learn More</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></div>
            </Link>
          </div>
        </div>
      </section>

      <section ref={metricsRef} id="impact-metrics" className="bg-forest text-on-forest py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-gutter-xl text-center">
            {metricsData.map((m, idx) => (
              <div key={m.label} className="flex flex-col items-center gap-1">
                <span className="font-display text-display-md-mobile lg:text-display-lg text-gold tabular-nums">{counts[idx].toLocaleString()}{m.suffix}</span>
                <span className="font-label text-label-lg text-on-forest/90">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10">
            <div className="max-w-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-leaf uppercase tracking-wider">Field Updates</span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">Featured Projects &amp; Recent Outreach</h2>
            </div>
            <Link to="/impact" className="inline-flex items-center gap-1.5 font-label text-label-lg text-forest hover:text-leaf shrink-0">
              <span>View All Projects</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden flex flex-col hover:border-leaf hover:shadow-md transition-all duration-surface-enter">
              <div className="aspect-video w-full bg-surface-container overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDJ0FVFof8bog_mr8PzwNPXr7VeWoZeGx5-CZcMr-HyKTJ3zIFj2IkbX7efjS3zdcF_8D69Uhtm0qdpcFzACFyJxZmixQzcScuV5oLECRfN4XVgsz4qZYr6vmZP-JY4l7s-sRyY0Oq4Vge__u2O_2Cs5RJx3On8NPbxy1LEqiRVebTo7b3io-9pGSUcktcKSnoE-J-_5kb9Fnn7Z91ThqyZvv5S4qtvaW0LQjUb3K-2ZgxJy0xY7BtTInRL0_Njkm-RIo1F" alt="Nigerian women collaborating in a tailoring and agribusiness training session in Umuahia South" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">Women &amp; Girls</span>
                  <span className="font-body text-body-sm text-on-surface-variant">Umuahia South • Oct 14, 2026</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface text-balance">Vocational Skills &amp; Micro-Grant Cohort for Rural Women</h3>
                <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Equipping 85 women across three rural wards with tailoring tools, agribusiness training, and cooperative savings support.</p>
                <Link to="/impact#projects" className="inline-flex items-center gap-1 font-label text-label-lg text-forest hover:text-leaf mt-2"><span>Read Case Study</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden flex flex-col hover:border-leaf hover:shadow-md transition-all duration-surface-enter">
              <div className="aspect-video w-full bg-surface-container overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCOQhhwN85x3XlpV-R7paeh0kYrKY9Ky3oZ5Lz9xXkEUh1mIjIsGirtGDSxNRuFh04Q5lpCa1Nr7pF8APbHuqI_8q9xBZTRQHcF8opPc5gwXDEjwTh2sPKjEnY3yOkZ4V4x_9AbfanBk5b9-ioKoYzNf7zJiaZxi-oS4lAtH87j8K8xSpIYM8xxqwl850SBHXplXiT4k4gsgVe_i4u0NtD3UKZlUs3Mqeke3I8ehj1YxHyQEhMPc5VQDOyFaMXLPYmo" alt="Nigerian youth volunteers planting tree saplings in Isiala Ngwa North" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">Environment</span>
                  <span className="font-body text-body-sm text-on-surface-variant">Isiala Ngwa • Sep 28, 2026</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface text-balance">Green Shield Reforestation &amp; Erosion Control Drive</h3>
                <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Youth volunteers and local schools planted 1,500 indigenous saplings along vulnerable gully-erosion corridors.</p>
                <Link to="/impact#projects" className="inline-flex items-center gap-1 font-label text-label-lg text-forest hover:text-leaf mt-2"><span>Read Case Study</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden flex flex-col hover:border-leaf hover:shadow-md transition-all duration-surface-enter">
              <div className="aspect-video w-full bg-surface-container overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDjXT_QiRoCMunHDF7HSiwXQHepQq5B4ccRf_CODQNK4l-ueuWjGHlZ1MyetD6W8YdFfc08x5hiwDty_6TwMIsvxU2QHcuWMh6K7OlkVpX53ROX7jVc7D2PiDbAvRJFn9k6_tVy6czKMdLR7kL4QlwuIHHqE5dSZFXnjqYVgEva8zYZml3oXwvahDlujzdIGM9K9HYveUzl12ydDw0HjMUuoz6KIe1eB53omqT-GhjjIU9-6GCdeauTGmyZuzlc7R4Y" alt="Youth participants and mentors in an interactive civic education session in Aba" className="w-full h-full object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">Youth &amp; Rights</span>
                  <span className="font-body text-body-sm text-on-surface-variant">Aba North • Sep 09, 2026</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface text-balance">Safe Schools &amp; Youth Civic Leadership Forum</h3>
                <p className="font-body text-body-md text-on-surface-variant line-clamp-2 flex-1">Training 120 secondary school peer ambassadors on GBV prevention, conflict resolution, and inclusive leadership.</p>
                <Link to="/impact#projects" className="inline-flex items-center gap-1 font-label text-label-lg text-forest hover:text-leaf mt-2"><span>Read Case Study</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface-container-low border-y border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <p className="font-label text-label-md text-on-surface-variant text-center uppercase tracking-wider mb-8">Trusted by Community Leaders, Civil Society Networks &amp; Institutional Partners</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-lg items-center justify-items-center">
            <div className="flex items-center gap-2 text-on-surface-variant hover:text-forest transition-colors"><span className="material-symbols-outlined text-2xl" aria-hidden="true">account_balance</span><span className="font-headline text-title-md">Abia Civil Society</span></div>
            <div className="flex items-center gap-2 text-on-surface-variant hover:text-leaf transition-colors"><span className="material-symbols-outlined text-2xl" aria-hidden="true">eco</span><span className="font-headline text-title-md">GreenWatch NG</span></div>
            <div className="flex items-center gap-2 text-on-surface-variant hover:text-forest transition-colors"><span className="material-symbols-outlined text-2xl" aria-hidden="true">school</span><span className="font-headline text-title-md">Umuahia Schools</span></div>
            <div className="flex items-center gap-2 text-on-surface-variant hover:text-leaf transition-colors"><span className="material-symbols-outlined text-2xl" aria-hidden="true">health_and_safety</span><span className="font-headline text-title-md">SafeHer Initiative</span></div>
            <div className="col-span-2 md:col-span-1 flex items-center gap-2 text-on-surface-variant hover:text-forest transition-colors"><span className="material-symbols-outlined text-2xl" aria-hidden="true">public</span><span className="font-headline text-title-md">Niger Delta Pact</span></div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
              <article className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-secondary-container text-leaf flex items-center justify-center"><span className="material-symbols-outlined text-xl" aria-hidden="true">volunteer_activism</span></div>
                <h3 className="font-title text-title-md text-on-surface">Volunteer</h3>
                <p className="font-body text-body-sm text-on-surface-variant flex-1">Join field outreach, research, or legal advocacy tracks.</p>
                <Link to="/get-involved#volunteer" className="inline-flex items-center gap-1 font-label text-label-md text-forest hover:text-leaf mt-2"><span>Apply Now</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </article>
              <article className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-secondary-container text-leaf flex items-center justify-center"><span className="material-symbols-outlined text-xl" aria-hidden="true">handshake</span></div>
                <h3 className="font-title text-title-md text-on-surface">Partner</h3>
                <p className="font-body text-body-sm text-on-surface-variant flex-1">Co-fund CSR initiatives and institutional grants.</p>
                <Link to="/get-involved#partner" className="inline-flex items-center gap-1 font-label text-label-md text-forest hover:text-leaf mt-2"><span>Collaborate</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </article>
              <article className="bg-forest text-on-forest rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-gold text-on-gold flex items-center justify-center"><span className="material-symbols-outlined text-xl" aria-hidden="true">favorite</span></div>
                <h3 className="font-title text-title-md text-on-forest">Donate</h3>
                <p className="font-body text-body-sm text-on-forest/85 flex-1">Directly fund grassroots workshops and relief drives.</p>
                <Link to="/get-involved#donate" className="inline-flex items-center gap-1 font-label text-label-md text-gold hover:underline mt-2"><span>Give Today</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></Link>
              </article>
            </div>
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-center gap-gutter-md">
              <div>
                <h3 className="font-headline text-headline-md text-on-surface">Quarterly Impact Updates</h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">Receive field reports, upcoming Abia State events, and annual transparency summaries.</p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-gutter-sm" noValidate>
                <label className="flex-1">
                  <span className="sr-only">Email address</span>
                  <div className="relative flex items-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-lg text-on-surface-variant absolute left-3 pointer-events-none">mail</span>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@organization.org" inputMode="email" className="w-full rounded border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none" />
                  </div>
                </label>
                <button type="submit" className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-forest text-on-forest font-label text-label-lg hover:bg-primary transition-colors duration-state-change shrink-0">Subscribe</button>
              </form>
              {subscribed && <p role="status" className="font-body text-body-sm text-leaf">Thank you for subscribing to PACEI quarterly updates.</p>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
