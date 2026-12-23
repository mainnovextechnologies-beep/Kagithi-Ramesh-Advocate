import Gallery from "./components/Gallery.jsx";
import { useState } from "react";
import {
  ArrowRight, Scale, ShieldCheck, Handshake, MessagesSquare, FileText, Gavel,
  MapPin, Phone, Clock3, Mail, Menu, CheckCircle2, Landmark, CarFront,
  Users, Home as HomeIcon, FileSignature, BriefcaseBusiness, ChevronRight,
  Star, MessageCircle
} from "lucide-react";
import Header from "./components/Header.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import FloatingActions from "./components/FloatingActions.jsx";
import { reviews, services } from "./data/reviews.js";

const PHONE = "+919052148926";
const WA = "919052148926";
const ADDRESS = "D, 1st Floor, D.No.18-2-292, Municipal Office Road, Opposite Fish Market, Near Leela Mahal Circle, Srinivasa Nagar, Madura Nagar, Tirupati, Andhra Pradesh 517501";
const MAP_SEARCH = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("KAGITHI RAMESH (Advocate) Legal Services, " + ADDRESS);
const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("KAGITHI RAMESH Advocate Legal Services, " + ADDRESS);
const REVIEW_URL = MAP_SEARCH;

function waLink(service = "General legal enquiry") {
  const msg = `Hello Advocate Kagithi Ramesh Garu, I would like to enquire about ${service}. Please guide me regarding a consultation.`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}

function EnquiryForm() {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", service: "", details: "" });
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.service || !form.details.trim()) {
      setError("Please complete all required fields.");
      return;
    }
    const digits = form.mobile.replace(/\D/g, "");
    if (!/^[+0-9 ()-]+$/.test(form.mobile) || digits.length < 10 || digits.length > 13) {
      setError("Please enter a valid mobile number.");
      return;
    }
    setError("");
    const msg = [
      "Hello Advocate Kagithi Ramesh Garu,",
      "I would like to enquire about your legal services.",
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Email: ${form.email || "Not provided"}`,
      `Legal Service: ${form.service}`,
      `Enquiry Details: ${form.details}`,
      "Please contact me regarding this enquiry. Thank you."
    ].join("\\n");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Full name <b>*</b><input name="name" value={form.name} onChange={update} placeholder="Your full name" required /></label>
      <label>Mobile number <b>*</b><input type="tel" autoComplete="tel" name="mobile" value={form.mobile} onChange={update} placeholder="Your contact number" inputMode="tel" required /></label>
      <label>Email address <span>(optional)</span><input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
      <label>Legal service <b>*</b><select name="service" value={form.service} onChange={update} required>
        <option value="">Select a service</option>{services.map(([name]) => <option key={name}>{name}</option>)}
      </select></label>
      <label className="full-field">Brief description of your enquiry <b>*</b><textarea name="details" value={form.details} onChange={update} placeholder="Briefly describe how we may assist you..." rows="4" required /></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="btn btn-gold form-submit" type="submit">Send Enquiry via WhatsApp <ArrowRight size={17} /></button>
    <p className="form-note">Please keep sensitive case details out of this form. Your enquiry will open in WhatsApp. Please review the message and press Send to submit it.</p>
  </form>;
}

function App() {
  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-pattern"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span></span> LEGAL SERVICES · TIRUPATI</div>
            <h1>Kagithi Ramesh<br /><em>Advocate in Tirupati</em></h1>
            <p className="hero-subtitle">Consult the office about civil disputes, criminal cases, family matters and property issues in Tirupati.</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#enquiry">Book a Consultation <ArrowRight size={17} /></a>
              <a className="btn btn-outline-light" href={`tel:${PHONE}`}><Phone size={17} /> Call Advocate</a>
            </div>
            <div className="hero-trust">
              <div><strong>4.8<span>/5</span></strong><span className="mini-stars">★★★★★</span><small>Google Business rating</small></div>
              <i></i>
              <div><strong>49</strong><small>Google reviews</small></div>
              <i></i>
              <div><strong>24/7</strong><small>Listed as open 24 hours</small></div>
            </div>
          </div>
          <a className="portrait" href="#gallery" aria-label="View the office gallery">
            <img src="/images/portrait.webp" alt="Advocate Kagithi Ramesh at his desk" width="340" height="510"/>
            <span>View gallery <ArrowRight size={17}/></span>
          </a>
        </div>
        <div className="hero-bottom-rule"></div>
      </section>

      <section className="intro-strip">
        <div className="container intro-inner">
          <div><span className="eyebrow">YOUR LEGAL SUPPORT</span><h2>Clear guidance for important legal matters.</h2></div>
          <p>Explore legal services, read client feedback and contact the office directly for an enquiry.</p>
          <a href="#services" className="text-link">Explore services <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-art">
            <img className="law-art" src="/images/legal.webp" alt="Brass scales beside an open law book" loading="lazy" decoding="async" />
            <div className="about-art-note"><Landmark size={19} /><span>Legal services in<br /><strong>Tirupati, Andhra Pradesh</strong></span></div>
          </div>
          <div className="about-content">
            <SectionHeading eyebrow="ABOUT THE PRACTICE" title="A considered approach to every legal matter." />
            <p className="body-copy">KAGITHI RAMESH (Advocate) Legal Services provides legal assistance across a range of civil, criminal, family, property and other legal matters. The practice emphasizes understanding each enquiry, communicating clearly and giving attention to the details of the matter.</p>
            <div className="value-list">
              <div><CheckCircle2 /><span><strong>Client-focused approach</strong><small>Taking time to understand the matter and the client's concerns.</small></span></div>
              <div><CheckCircle2 /><span><strong>Clear communication</strong><small>Explaining legal processes and available next steps.</small></span></div>
              <div><CheckCircle2 /><span><strong>Multiple areas of practice</strong><small>Assistance across civil, criminal, family and related matters.</small></span></div>
            </div>
            <a className="text-link" href="#contact">Contact the office <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <SectionHeading centered eyebrow="AREAS OF LEGAL ASSISTANCE" title="Legal services" description="Explore the legal service areas listed by the practice. Contact the office to discuss the details of your matter." />
          <div className="services-grid">
            {services.map(([name, desc], index) => {
              const icons = [Scale, HomeIcon, Handshake, FileSignature, BriefcaseBusiness, FileText, Gavel, CarFront, Users, Users, Landmark, ShieldCheck, FileText, Users];
              const Icon = icons[index] || Scale;
              return <article className="service-card" key={name}>
                <div className="service-icon"><Icon size={23} strokeWidth={1.7} /></div>
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{name}</h3><p>{desc}</p>
                <a href={waLink(name)} target="_blank" rel="noreferrer" className="service-link">Enquire now <ArrowRight size={15} /></a>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container why-grid">
          <div><span className="eyebrow eyebrow-light">WHY CONTACT THE PRACTICE</span><h2>Professional support.<br /><em>Personal attention.</em></h2><p>Every legal matter has its own facts and circumstances. Start with a direct enquiry to understand the process and discuss the assistance you may need.</p><a className="btn btn-gold" href="#enquiry">Make an enquiry <ArrowRight size={17} /></a></div>
          <div className="why-points">
            <div><MessagesSquare /><span><strong>Clear communication</strong><small>Enquiries and next steps explained in a straightforward way.</small></span></div>
            <div><ShieldCheck /><span><strong>Attention to detail</strong><small>Careful consideration of the information shared.</small></span></div>
            <div><Handshake /><span><strong>Client-focused assistance</strong><small>A professional approach to understanding your concerns.</small></span></div>
            <div><Scale /><span><strong>Range of legal matters</strong><small>Support across several listed legal practice areas.</small></span></div>
          </div>
        </div>
      </section>

      <Gallery />
      <section className="section reviews-section" id="reviews">
        <div className="container">
          <div className="reviews-top">
            <SectionHeading eyebrow="CLIENT FEEDBACK" title="What clients say" description="A selection of three customer reviews supplied from the Google Business Profile." />
            <div className="rating-panel"><div className="rating-number">4.8<span>/5</span></div><div className="rating-stars">★★★★★</div><p>Based on 49 Google reviews</p><small>Rating shown as supplied</small></div>
          </div>
          <div className="reviews-grid">
            {reviews.map((review, i) => <article className="review-card" key={review.name}>
              <div className="review-head"><div className={`review-avatar avatar-${i}`}>{review.name.charAt(0)}</div><div><strong>{review.name}</strong><small>Google reviewer</small></div><span className="google-g">G</span></div>
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>{review.text}</p>
              <div className="review-foot"><span><CheckCircle2 size={14} /> Supplied Google review</span><span>5.0 / 5</span></div>
            </article>)}
          </div>
          <div className="reviews-more"><p>Want to read more customer feedback?</p><a className="btn btn-navy" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">Show More Google Reviews <ArrowRight size={17} /></a></div>
        </div>
      </section>

      <section className="enquiry-section" id="enquiry">
        <div className="container enquiry-grid">
          <div className="enquiry-copy"><span className="eyebrow eyebrow-light">START A CONVERSATION</span><h2>Tell us how we may <em>assist you.</em></h2><p>Share a brief description of your enquiry. The form will prepare a message and open WhatsApp so you can review and send it.</p>
            <div className="enquiry-contact"><div><Phone /><span><small>Call the office</small><strong>+91 90521 48926</strong></span></div><div><MessageCircle /><span><small>WhatsApp enquiries</small><strong>Message the office</strong></span></div></div>
          </div>
          <div className="form-card"><div className="form-card-heading"><h3>Enquiry form</h3><p>Fields marked * are required.</p></div><EnquiryForm /></div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container">
          <SectionHeading centered eyebrow="GET IN TOUCH" title="Visit or contact the office" description="Find the office near Leela Mahal Circle, Tirupati, or contact the practice directly." />
          <div className="contact-grid">
            <div className="contact-details">
              <div className="contact-item"><span><MapPin /></span><div><small>Office address</small><p>{ADDRESS}</p></div></div>
              <div className="contact-item"><span><Phone /></span><div><small>Phone</small><a href={`tel:${PHONE}`}>+91 90521 48926</a></div></div>
              <div className="contact-item"><span><Clock3 /></span><div><small>Business hours</small><p>Open 24 hours (as listed on Google)</p></div></div>
              <div className="contact-buttons"><a className="btn btn-navy" href={`tel:${PHONE}`}><Phone size={17} /> Call now</a><a className="btn btn-outline-navy" href={DIRECTIONS} target="_blank" rel="noreferrer"><MapPin size={17} /> Get directions</a></div>
            </div>
            <div className="map-frame"><iframe title="Map showing KAGITHI RAMESH Advocate Legal Services in Tirupati" src={`https://maps.google.com/maps?q=${encodeURIComponent("KAGITHI RAMESH Advocate Legal Services, D.No.18-2-292 Municipal Office Road, Tirupati Andhra Pradesh 517501")}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Scale size={23} /></span><span><strong>KAGITHI RAMESH</strong><small>ADVOCATE · LEGAL SERVICES</small></span></a><p>Legal assistance across civil, criminal, family, property and related matters in Tirupati, Andhra Pradesh.</p></div>
        <div><h4>Explore</h4><a href="#about">About</a><a href="#services">Legal services</a><a href="#gallery">Gallery</a><a href="#reviews">Client reviews</a><a href="#contact">Contact</a></div>
        <div><h4>Contact</h4><a href={`tel:${PHONE}`}>+91 90521 48926</a><a href={MAP_SEARCH} target="_blank" rel="noreferrer">Find us on Google Maps</a><p>Tirupati, Andhra Pradesh 517501</p></div>
      </div>
      <div className="credit"><img src="/images/ma.webp" alt="" width="66" height="49"/><div>Designed and developed by<strong>MA Innovex Technologies</strong></div></div>
      <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} KAGITHI RAMESH (Advocate) Legal Services.</span><span>Website information is general and does not constitute legal advice.</span></div></div>
    </footer>
    <FloatingActions />
  </>;
}

export default App;