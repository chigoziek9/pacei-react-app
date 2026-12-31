import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <>
      <section className="bg-forest text-on-forest py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-md text-on-primary-container mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-forest">Contact Us</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance max-w-3xl">Connect With Our Team in Abia State</h1>
          <p className="font-body text-body-lg text-on-forest/90 max-w-2xl mt-4 text-pretty">Reach out for grant partnerships, media inquiries, volunteer onboarding, or confidential community program support.</p>
        </div>
      </section>
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg lg:p-gutter-xl">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">Send Us a Message</h2>
            <p className="font-body text-body-sm text-on-surface-variant mb-6">Select an inquiry category so we can route your message directly to the right program lead.</p>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md" noValidate>
              <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Full Name *</span><input type="text" required placeholder="Chukwuemeka Obi" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Email Address *</span><input type="email" required placeholder="you@organization.org" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Phone Number (Optional)</span><input type="tel" placeholder="+234 800 000 0000" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">Subject *</span>
                <select required className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Partnership & Grants">Partnership &amp; Grants</option>
                  <option value="Volunteering">Volunteering</option>
                  <option value="Media & Press">Media &amp; Press</option>
                  <option value="Program Support">Program Support</option>
                </select>
              </label>
              <label className="sm:col-span-2 flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Message *</span><textarea rows="5" required placeholder="How can PACEI collaborate with or support you?" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="px-6 py-3 rounded bg-forest text-on-forest font-label text-label-lg hover:bg-primary transition-colors">Send Message</button>
                {submitted && <span role="status" className="font-body text-body-sm text-leaf">Thank you! Your message has been routed to our Umuahia office.</span>}
              </div>
            </form>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">Direct Contact Details</h2>
              <div className="flex items-start gap-3"><span className="material-symbols-outlined text-xl text-leaf mt-0.5" aria-hidden="true">location_on</span><div><span className="font-label text-label-md text-on-surface block">Operating Office</span><span className="font-body text-body-sm text-on-surface-variant">No. 14 Aba Road, Umuahia, Abia State, Nigeria</span></div></div>
              <div className="flex items-start gap-3"><span className="material-symbols-outlined text-xl text-leaf mt-0.5" aria-hidden="true">mail</span><div><span className="font-label text-label-md text-on-surface block">Confirmed Email</span><a href="mailto:info@paceing.org" className="font-body text-body-sm text-forest hover:underline">info@paceing.org</a></div></div>
              <div className="flex items-start gap-3"><span className="material-symbols-outlined text-xl text-leaf mt-0.5" aria-hidden="true">schedule</span><div><span className="font-label text-label-md text-on-surface block">Office Hours</span><span className="font-body text-body-sm text-on-surface-variant">Mon–Fri, 9:00 AM – 5:00 PM WAT</span></div></div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a href="https://wa.me/2348034128900" className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-leaf text-on-leaf font-label text-label-md hover:bg-forest transition-colors"><span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span><span>Chat on WhatsApp</span></a>
                <a href="tel:+2348034128900" className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:border-leaf"><span className="material-symbols-outlined text-lg" aria-hidden="true">call</span><span>+234 803 412 8900</span></a>
              </div>
            </div>
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-3">
              <div className="flex items-center justify-between"><h3 className="font-title text-title-md text-on-surface">Abia State Operating Area</h3><span className="font-mono text-mono-sm text-leaf">5.5249° N, 7.4946° E</span></div>
              <div className="aspect-video w-full rounded-md bg-secondary-container border border-outline-variant flex flex-col items-center justify-center gap-2 p-4 text-center">
                <span className="material-symbols-outlined text-4xl text-forest" aria-hidden="true">pin_drop</span>
                <p className="font-title text-title-md text-forest">Umuahia, Abia State</p>
                <p className="font-body text-body-sm text-on-secondary-container">Serving Umuahia, Aba, Bende, Isiala Ngwa &amp; Ikwuano LGAs</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
