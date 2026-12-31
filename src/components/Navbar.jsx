import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const mobileSections = [
  {
    key: 'about',
    label: 'About',
    to: '/about',
    items: [
      { label: 'Our Story', to: '/about#story' },
      { label: 'Team & Board', to: '/about#team' },
      { label: 'Governance', to: '/about#governance' },
    ]
  },
  {
    key: 'our-work',
    label: 'Our Work',
    to: '/our-work',
    items: [
      { label: 'Women & Girls Empowerment', to: '/our-work#women-girls' },
      { label: 'Youth Development', to: '/our-work#youth' },
      { label: 'Human Rights & GBV', to: '/our-work#gbv' },
      { label: 'Environment & Climate', to: '/our-work#environment' },
      { label: 'Inclusive Communities', to: '/our-work#communities' },
    ],
  },
  {
    key: 'impact',
    label: 'Impact',
    to: '/impact',
    items: [
      { label: 'Projects', to: '/impact#projects' },
      { label: 'News & Events', to: '/impact#news' },
      { label: 'Research & Reports', to: '/impact#research' },
    ],
  },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMobileGroup(null);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMobileGroup = (key) => {
    setOpenMobileGroup((prev) => (prev === key ? null : key));
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'px-3 py-2 rounded font-label text-label-lg text-forest bg-secondary-container'
      : 'px-3 py-2 rounded font-label text-label-lg text-on-surface hover:text-forest hover:bg-surface-container-low transition-colors duration-state-change';

  const dropdownBtnClass = (path) =>
    location.pathname.startsWith(path)
      ? 'inline-flex items-center gap-1 px-3 py-2 rounded font-label text-label-lg text-forest bg-secondary-container transition-colors duration-state-change'
      : 'inline-flex items-center gap-1 px-3 py-2 rounded font-label text-label-lg text-on-surface hover:text-forest hover:bg-surface-container-low transition-colors duration-state-change';

  return (
    <>
      <div className="hidden lg:block bg-primary text-on-primary border-b border-on-primary/10">
        <div className="max-w-7xl mx-auto px-gutter-lg py-2 flex items-center justify-between text-body-sm">
          <div className="flex items-center gap-gutter-lg">
            <a href="mailto:info@paceing.org" className="inline-flex items-center gap-1.5 text-on-primary/90 hover:text-gold transition-colors duration-state-change">
              <span className="material-symbols-outlined text-base" aria-hidden="true">mail</span>
              <span>info@paceing.org</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-on-primary/90">
              <span className="material-symbols-outlined text-base" aria-hidden="true">location_on</span>
              <span>Abia State, Nigeria</span>
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="font-label text-label-sm text-on-primary/70">Follow PACEI:</span>
            <a href="#facebook" aria-label="PACEI on Facebook" className="text-on-primary/85 hover:text-gold transition-colors duration-state-change">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z" /></svg>
            </a>
            <a href="#linkedin" aria-label="PACEI on LinkedIn" className="text-on-primary/85 hover:text-gold transition-colors duration-state-change">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
            </a>
            <a href="#instagram" aria-label="PACEI on Instagram" className="text-on-primary/85 hover:text-gold transition-colors duration-state-change">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" /></svg>
            </a>
          </div>
        </div>
      </div>

      <header id="main-navbar" className={`sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant transition-shadow duration-state-change ${scrolled ? 'shadow-sm' : ''}`}>
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
          <Link to="/" className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded">
            <div className="w-10 h-10 rounded-md bg-forest text-on-forest flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.5-3.5-7-7.5-7-11.5C5 5.36 8.13 3 12 3s7 2.36 7 6.5c0 4-2.5 8-7 11.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M12 11l3-2M12 14l-3-2" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-forest leading-tight tracking-tight">PACEI</span>
              <span className="font-label text-label-sm text-on-surface-variant hidden sm:block">Community &amp; Environmental Impact</span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <div className="relative group">
              <Link to="/about" className={dropdownBtnClass('/about')}>
                <span>About</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">expand_more</span>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-surface-enter absolute left-0 top-full pt-2 w-52 z-50">
                <div className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-lg py-1.5">
                  <Link to="/about#story" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Our Story</Link>
                  <Link to="/about#team" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Team &amp; Board</Link>
                  <Link to="/about#governance" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Governance</Link>
                </div>
              </div>
            </div>
            <div className="relative group">
              <Link to="/our-work" className={dropdownBtnClass('/our-work')}>
                <span>Our Work</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">expand_more</span>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-surface-enter absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-lg py-1.5">
                  <Link to="/our-work#women-girls" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Women &amp; Girls Empowerment</Link>
                  <Link to="/our-work#youth" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Youth Development</Link>
                  <Link to="/our-work#gbv" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Human Rights &amp; GBV Prevention</Link>
                  <Link to="/our-work#environment" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Environment &amp; Climate Action</Link>
                  <Link to="/our-work#communities" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Inclusive &amp; Sustainable Communities</Link>
                </div>
              </div>
            </div>
            <div className="relative group">
              <Link to="/impact" className={dropdownBtnClass('/impact')}>
                <span>Impact</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">expand_more</span>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-surface-enter absolute left-0 top-full pt-2 w-52 z-50">
                <div className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-lg py-1.5">
                  <Link to="/impact#projects" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Projects</Link>
                  <Link to="/impact#news" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">News &amp; Events</Link>
                  <Link to="/impact#research" className="block px-4 py-2 font-body text-body-sm text-on-surface hover:bg-secondary-container hover:text-forest">Research &amp; Reports</Link>
                </div>
              </div>
            </div>
            <NavLink to="/get-involved" className={navLinkClass}>Get Involved</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/get-involved#donate" className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-gold text-on-gold font-label text-label-lg hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
              Donate
            </Link>
            <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open navigation menu" aria-expanded={drawerOpen} className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-scrim/60" onClick={() => setDrawerOpen(false)} />
          <aside className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-surface-container-lowest shadow-xl flex flex-col p-gutter-lg pb-24 overflow-y-auto">
            <div className="flex items-center justify-between pb-gutter-md border-b border-outline-variant">
              <span className="font-headline text-title-lg text-forest">PACEI Menu</span>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu" className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">close</span>
              </button>
            </div>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 py-gutter-md flex-1">
              <NavLink to="/" end className={({ isActive }) => `px-3 py-2.5 rounded font-label text-label-lg ${isActive ? 'bg-secondary-container text-forest' : 'text-on-surface hover:bg-surface-container-low'}`}>Home</NavLink>

              {mobileSections.map((section) => {
                const isOpen = openMobileGroup === section.key;
                const isSectionActive = location.pathname.startsWith(section.to);
                return (
                  <div key={section.key} className="py-0.5">
                    <div className={`flex items-center justify-between rounded ${isSectionActive ? 'bg-secondary-container/60 text-forest' : 'text-on-surface hover:bg-surface-container-low'}`}>
                      <Link
                        to={section.to}
                        className="flex-1 px-3 py-2.5 font-label text-label-lg"
                      >
                        {section.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleMobileGroup(section.key)}
                        aria-expanded={isOpen}
                        aria-label={`Toggle ${section.label} submenu`}
                        className="inline-flex items-center justify-center w-10 h-10 mr-1 rounded text-on-surface-variant hover:text-forest hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      >
                        <span
                          className={`material-symbols-outlined text-xl transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-1 ml-3 pl-3 border-l border-outline-variant flex flex-col gap-0.5">
                        {section.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block px-3 py-2 rounded font-body text-body-md text-on-surface hover:bg-surface-container-low hover:text-forest"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <NavLink to="/get-involved" className={({ isActive }) => `px-3 py-2.5 rounded font-label text-label-lg ${isActive ? 'bg-secondary-container text-forest' : 'text-on-surface hover:bg-surface-container-low'}`}>Get Involved</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `px-3 py-2.5 rounded font-label text-label-lg ${isActive ? 'bg-secondary-container text-forest' : 'text-on-surface hover:bg-surface-container-low'}`}>Contact</NavLink>
            </nav>
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-3">
              <Link to="/get-involved#donate" className="w-full inline-flex items-center justify-center px-5 py-3 rounded bg-gold text-on-gold font-label text-label-lg hover:bg-gold-hover">Donate Now</Link>
              <span className="font-body text-body-sm text-on-surface-variant text-center">info@paceing.org • Abia State, Nigeria</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
