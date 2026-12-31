import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-12 border-b border-on-primary/15">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-on-primary text-primary flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.5-3.5-7-7.5-7-11.5C5 5.36 8.13 3 12 3s7 2.36 7 6.5c0 4-2.5 8-7 11.5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M12 11l3-2M12 14l-3-2" />
                </svg>
              </div>
              <span className="font-headline text-title-lg text-on-primary">PACEI</span>
            </div>
            <p className="font-body text-body-sm text-on-primary/80 text-pretty">
              Pact for Community and Environmental Impact is a registered Nigerian non-profit advancing health, climate resilience, and human dignity. We partner with grassroots communities to build inclusive futures.
            </p>
            <div className="flex items-center gap-gutter-md pt-1">
              <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-on-primary/10 flex items-center justify-center text-on-primary hover:bg-gold hover:text-on-gold transition-colors duration-state-change">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z" /></svg>
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-on-primary/10 flex items-center justify-center text-on-primary hover:bg-gold hover:text-on-gold transition-colors duration-state-change">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
              </a>
              <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-on-primary/10 flex items-center justify-center text-on-primary hover:bg-gold hover:text-on-gold transition-colors duration-state-change">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" /></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-primary mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 font-body text-body-sm text-on-primary/80">
              <li><Link to="/" className="hover:text-gold transition-colors duration-state-change">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors duration-state-change">About Us</Link></li>
              <li><Link to="/our-work" className="hover:text-gold transition-colors duration-state-change">Our Work</Link></li>
              <li><Link to="/impact" className="hover:text-gold transition-colors duration-state-change">Impact &amp; Reports</Link></li>
              <li><Link to="/get-involved" className="hover:text-gold transition-colors duration-state-change">Get Involved</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors duration-state-change">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-primary mb-4">Focus Areas</h4>
            <ul className="flex flex-col gap-2.5 font-body text-body-sm text-on-primary/80">
              <li><Link to="/our-work#women-girls" className="hover:text-gold transition-colors duration-state-change">Women &amp; Girls Empowerment</Link></li>
              <li><Link to="/our-work#youth" className="hover:text-gold transition-colors duration-state-change">Youth Development</Link></li>
              <li><Link to="/our-work#gbv" className="hover:text-gold transition-colors duration-state-change">Human Rights &amp; GBV Prevention</Link></li>
              <li><Link to="/our-work#environment" className="hover:text-gold transition-colors duration-state-change">Environment &amp; Climate Action</Link></li>
              <li><Link to="/our-work#communities" className="hover:text-gold transition-colors duration-state-change">Inclusive &amp; Sustainable Communities</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-title text-title-md text-on-primary mb-1">Contact &amp; Compliance</h4>
            <p className="font-body text-body-sm text-on-primary/80">Umuahia, Abia State, Nigeria</p>
            <a href="tel:+2348034128900" className="font-body text-body-sm text-on-primary/80 hover:text-gold transition-colors duration-state-change">+234 803 412 8900 (Phone / WhatsApp)</a>
            <a href="mailto:info@paceing.org" className="font-body text-body-sm text-on-primary/80 hover:text-gold transition-colors duration-state-change">info@paceing.org</a>
            <div className="mt-2 inline-flex items-center gap-2 self-start px-3 py-1.5 rounded bg-on-primary/10 border border-on-primary/20">
              <span className="material-symbols-outlined text-base text-gold" aria-hidden="true">verified</span>
              <span className="font-mono text-mono-sm text-on-primary">CAC Reg: IT/184920</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-body-sm text-on-primary/70">
          <span>© 2026 PACEI (Pact for Community and Environmental Impact). All rights reserved.</span>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/about#governance" className="hover:text-gold transition-colors duration-state-change">Privacy Policy</Link>
            <Link to="/about#governance" className="hover:text-gold transition-colors duration-state-change">Safeguarding Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
