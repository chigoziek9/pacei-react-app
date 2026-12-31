import { useState } from 'react';
import { Link } from 'react-router-dom';

const tiers = [
  { amount: '₦5,000', desc: 'Provides menstrual hygiene kits for 2 secondary school girls.' },
  { amount: '₦15,000', desc: 'Funds 10 indigenous tree saplings and youth stewardship care.' },
  { amount: '₦50,000', desc: "Sponsors a rural woman's vocational startup toolkit & training." },
];

export default function GetInvolved() {
  const [freq, setFreq] = useState('One-Time');
  const [selectedAmount, setSelectedAmount] = useState('₦5,000');
  const [customAmount, setCustomAmount] = useState('');
  const [donateFeedback, setDonateFeedback] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [volSubmitted, setVolSubmitted] = useState(false);

  const handleCopy = (val) => {
    if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(val);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }
    setVolSubmitted(true);
    e.target.reset();
  };

  return (
    <>
      <section className="bg-forest text-on-forest py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-md text-on-primary-container mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-forest">Get Involved &amp; Donate</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance max-w-3xl">Stand With Grassroots Communities in Nigeria</h1>
          <p className="font-body text-body-lg text-on-forest/90 max-w-2xl mt-4 text-pretty">Contribute your skills as a volunteer, co-fund high-impact programs as an institutional partner, or make a direct donation today.</p>
        </div>
      </section>

      <section id="donate" className="py-section-sm lg:py-section-lg bg-surface-container-lowest border-b border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div><span className="font-label text-label-md text-leaf uppercase tracking-wider">Direct Support</span><h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">Make a Donation</h2></div>
              <div className="inline-flex rounded-md border border-outline-variant p-1 bg-surface-container-low" role="group" aria-label="Donation frequency">
                {['One-Time', 'Monthly'].map((f) => (
                  <button key={f} type="button" onClick={() => setFreq(f)} className={`px-3.5 py-1.5 rounded font-label text-label-md ${freq === f ? 'bg-forest text-on-forest' : 'text-on-surface'}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {tiers.map((t) => (
                <button key={t.amount} type="button" onClick={() => { setSelectedAmount(t.amount); setCustomAmount(''); }} className={`text-left p-gutter-md rounded-md flex flex-col gap-1 ${selectedAmount === t.amount && !customAmount ? 'border-2 border-forest bg-secondary-container/40' : 'border border-outline-variant bg-surface hover:border-leaf'}`}>
                  <span className={`font-display text-headline-md tabular-nums ${selectedAmount === t.amount && !customAmount ? 'text-forest' : 'text-on-surface'}`}>{t.amount}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">{t.desc}</span>
                </button>
              ))}
              <div className="p-gutter-md rounded-md border border-outline-variant bg-surface flex flex-col gap-1">
                <label htmlFor="custom-amount" className="font-label text-label-md text-on-surface">Custom Amount (NGN)</label>
                <input id="custom-amount" type="number" min="1000" value={customAmount} onChange={(e) => { setCustomAmount(e.target.value); if (e.target.value) setSelectedAmount(`₦${Number(e.target.value).toLocaleString()}`); }} placeholder="Enter amount (₦)" className="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-body-md text-on-surface focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button type="button" onClick={() => setDonateFeedback(true)} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold text-on-gold font-label text-label-lg hover:bg-gold-hover transition-colors">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">lock</span>
                <span>Donate {selectedAmount} ({freq}) via Paystack</span>
              </button>
              <span className="font-body text-body-sm text-on-surface-variant">Cards, Bank Transfer &amp; USSD supported</span>
            </div>
            {donateFeedback && <p role="status" className="font-body text-body-sm text-leaf">Online checkout gateway ready — thank you for choosing to support PACEI's mission!</p>}
            <p className="font-body text-body-sm text-on-surface-variant">100% of donations are tracked under CAC (IT/184920) governance. Email <a href="mailto:info@paceing.org" className="text-forest underline">info@paceing.org</a> for an official tax-exempt receipt.</p>
          </div>
          <div className="lg:col-span-5 bg-forest text-on-forest rounded-lg p-gutter-lg flex flex-col gap-4">
            <div className="flex items-center gap-2"><span className="material-symbols-outlined text-gold text-2xl" aria-hidden="true">account_balance</span><h3 className="font-headline text-headline-md text-on-forest">Direct Bank Transfer (NGN)</h3></div>
            <div className="bg-on-forest/10 rounded-md p-gutter-md flex flex-col gap-3 border border-on-forest/15">
              <div><span className="font-label text-label-sm text-on-primary-container block">Bank Name</span><span className="font-title text-title-md text-on-forest">Zenith Bank Plc</span></div>
              <div><span className="font-label text-label-sm text-on-primary-container block">Account Name</span><span className="font-title text-title-md text-on-forest">Pact for Community and Environmental Impact</span></div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-on-forest/15">
                <div><span className="font-label text-label-sm text-on-primary-container block">NGN Account Number</span><span className="font-mono text-title-lg text-gold tabular-nums">1018492034</span></div>
                <button type="button" onClick={() => handleCopy('1018492034')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-gold text-on-gold font-label text-label-sm hover:bg-gold-hover"><span className="material-symbols-outlined text-base" aria-hidden="true">content_copy</span><span>{copiedKey === '1018492034' ? 'Copied ✓' : 'Copy'}</span></button>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-on-forest/15">
                <div><span className="font-label text-label-sm text-on-primary-container block">USD Domiciliary Account</span><span className="font-mono text-body-md text-on-forest tabular-nums">5074192830</span></div>
                <button type="button" onClick={() => handleCopy('5074192830')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-on-forest/15 text-on-forest font-label text-label-sm hover:bg-on-forest/25"><span className="material-symbols-outlined text-base" aria-hidden="true">content_copy</span><span>{copiedKey === '5074192830' ? 'Copied ✓' : 'Copy'}</span></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="volunteer" className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-leaf uppercase tracking-wider">Volunteer Tracks</span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">Volunteer With PACEI</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">Whether you are based in Abia State for field outreach or contributing remotely in research and communications, your time multiplies our reach.</p>
            <div className="flex flex-col gap-3">
              <div className="p-4 rounded-md bg-surface-container-lowest border border-outline-variant"><h3 className="font-title text-title-md text-forest">Field Outreach &amp; Logistics</h3><p className="font-body text-body-sm text-on-surface-variant">Support community workshops, tree planting, and rural health drives.</p></div>
              <div className="p-4 rounded-md bg-surface-container-lowest border border-outline-variant"><h3 className="font-title text-title-md text-forest">Research, Policy &amp; Writing</h3><p className="font-body text-body-sm text-on-surface-variant">Assist with baseline surveys, grant proposals, and policy briefs.</p></div>
              <div className="p-4 rounded-md bg-surface-container-lowest border border-outline-variant"><h3 className="font-title text-title-md text-forest">Media, Comms &amp; Legal/GBV Support</h3><p className="font-body text-body-sm text-on-surface-variant">Document field impact stories or provide pro-bono legal referral guidance.</p></div>
            </div>
          </div>
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg lg:p-gutter-xl">
            <h3 className="font-headline text-headline-md text-on-surface mb-4">Volunteer Application Form</h3>
            <form onSubmit={handleVolunteerSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md" noValidate>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Full Name *</span><input type="text" required placeholder="Adaobi Kalu" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Email Address *</span><input type="email" required placeholder="you@example.com" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Phone / WhatsApp *</span><input type="tel" required placeholder="+234 800 000 0000" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <label className="flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Location (City / LGA) *</span><input type="text" required placeholder="Umuahia, Abia State" className="rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <div className="sm:col-span-2 flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">Area of Interest</span>
                <div className="grid grid-cols-2 gap-2 font-body text-body-sm">
                  <label className="inline-flex items-center gap-2"><input type="checkbox" className="rounded text-forest focus:ring-forest" /> Field Outreach</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" className="rounded text-forest focus:ring-forest" /> Research &amp; Writing</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" className="rounded text-forest focus:ring-forest" /> Media &amp; Comms</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" className="rounded text-forest focus:ring-forest" /> Legal / GBV Support</label>
                </div>
              </div>
              <label className="sm:col-span-2 flex flex-col gap-1"><span className="font-label text-label-md text-on-surface">Short Motivation Note</span><textarea rows="3" placeholder="Tell us why you would like to volunteer with PACEI..." className="rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-md focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></label>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                <button type="submit" className="px-6 py-3 rounded bg-forest text-on-forest font-label text-label-lg hover:bg-primary transition-colors">Submit Volunteer Application</button>
                {volSubmitted && <span role="status" className="font-body text-body-sm text-leaf">Application received! Our volunteer coordinator will reach out within 3 business days.</span>}
              </div>
            </form>
          </div>
        </div>
      </section>

      <section id="partner" className="py-section-sm lg:py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-label-md text-leaf uppercase tracking-wider">Institutional &amp; CSR Partnerships</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Partner With PACEI to Scale Grassroots Impact</h2>
              <p className="font-body text-body-md text-on-surface-variant">We collaborate with Corporate CSR teams, institutional grantmakers, government ministries, and peer NGOs to co-fund and execute transparent, measurable community programs.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/contact?subject=Partnership+%26+Grants" className="px-5 py-3 rounded bg-forest text-on-forest font-label text-label-lg hover:bg-primary transition-colors">Schedule Partnership Call</Link>
              <Link to="/contact?subject=Capability+Statement" className="px-5 py-3 rounded border border-outline-variant bg-surface text-forest font-label text-label-lg hover:border-leaf transition-colors">Request Capability Statement</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
