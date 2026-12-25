import { ArrowUpRight, Check, Clock3, MapPin, Phone, ShieldCheck, Sparkles, Star, Smile, Menu, Instagram, Facebook } from "lucide-react";

const phone = "+919824935334";
const mapsUrl = "https://maps.app.goo.gl/4iapbfHbEaomx7Xm9";

const services = [
  { n: "01", title: "Dental Check-ups", desc: "A closer look at your oral health, with time to discuss your concerns.", icon: "◌" },
  { n: "02", title: "Root Canal Care", desc: "Assessment and treatment planning for teeth affected by deep decay or infection.", icon: "⌁" },
  { n: "03", title: "Tooth Restoration", desc: "Options to help restore the function and appearance of damaged teeth.", icon: "◇" },
  { n: "04", title: "Teeth Cleaning", desc: "Professional cleaning guidance to support healthier teeth and gums.", icon: "✳" },
  { n: "05", title: "Tooth Removal", desc: "A clinical assessment and clear guidance when extraction may be needed.", icon: "＋" },
  { n: "06", title: "Smile Care", desc: "Discuss your smile goals and understand suitable treatment options.", icon: "♡" }
];

const reviews = [
  { quote: "Patients have mentioned root canal treatment and the clinic's professional, approachable care in their public feedback.", source: "Review themes · Google listing" },
  { quote: "A clean clinic environment and a helpful approach are recurring themes in patient feedback.", source: "Review themes · Google listing" },
  { quote: "People appreciate clear communication and support during their dental visits.", source: "Review themes · Google listing" }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}</div>;
}

export default function Home() {
  return (
    <main>
      <div className="topline"><span>YOUR NEIGHBOURHOOD DENTAL CLINIC</span><span>GHATLODIA · AHMEDABAD</span></div>
      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="Akshar Dental Clinic home"><span className="brand-mark">A<span>+</span></span><span>AKSHAR <small>DENTAL CLINIC</small></span></a>
        <nav className="navlinks"><a href="#care">Treatments</a><a href="#approach">Our approach</a><a href="#reviews">Patient feedback</a><a href="#visit">Find us</a></nav>
        <a className="nav-cta" href={`tel:${phone}`}>Call the clinic <ArrowUpRight size={16}/></a>
        <a className="mobile-call" href={`tel:${phone}`} aria-label="Call clinic"><Phone size={19}/></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <SectionLabel>AKSHAR DENTAL CLINIC · AHMEDABAD</SectionLabel>
          <h1>A healthier smile<br/>starts with <em>being heard.</em></h1>
          <p className="hero-lead">Thoughtful dental care, clear conversations and a welcoming neighbourhood clinic in Ghatlodia.</p>
          <div className="hero-actions"><a className="btn-primary" href={`tel:${phone}`}>Book a consultation <ArrowUpRight size={17}/></a><a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div>
          <div className="proof"><div className="stars"><Star/><Star/><Star/><Star/><Star/></div><div><strong>4.8 / 5</strong><span>Google rating · 34 reviews</span></div><i/></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Illustrative modern dental clinic interior" />
          <div className="photo-note"><span className="note-icon"><Smile size={20}/></span><span><b>Care that feels personal</b><small>One visit at a time</small></span></div>
          <div className="round-stamp"><span>YOUR SMILE<br/>MATTERS</span><Sparkles size={19}/></div>
        </div>
        <div className="hero-bottom"><span>01 / A MORE CONSIDERED DENTAL VISIT</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad" id="approach"><div className="wrap intro-grid">
        <div><SectionLabel>A LITTLE ABOUT US</SectionLabel><h2>Good dental care is<br/><em>built on trust.</em></h2></div>
        <div className="intro-text"><p>At Akshar Dental Clinic, we believe a comfortable dental visit begins with listening. Whether you are coming in for a routine concern or need help understanding a treatment option, start with a conversation with the clinic.</p><p>Our aim is to make it easier for individuals and families around Ghatlodia to take the next step in looking after their oral health.</p><a className="text-link dark-link" href={`tel:${phone}`}>Speak with the clinic <ArrowUpRight size={16}/></a></div>
      </div></section>

      <section className="care section-pad" id="care"><div className="wrap">
        <div className="section-head"><div><SectionLabel>CARE & TREATMENTS</SectionLabel><h2>Support for your<br/><em>everyday smile.</em></h2></div><p>Every smile is different. The right treatment starts with a proper dental assessment and a conversation about your needs.</p></div>
        <div className="service-grid">{services.map((s) => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n}</span><span className="service-icon">{s.icon}</span></div><h3>{s.title}</h3><p>{s.desc}</p><a href={`tel:${phone}`} aria-label={`Call to enquire about ${s.title}`}>Enquire <ArrowUpRight size={15}/></a></article>)}</div>
        <p className="fineprint">Treatment availability should be confirmed directly with the clinic. A dentist will advise on suitability after examination.</p>
      </div></section>

      <section className="quote-band"><div className="wrap quote-inner"><span className="quote-mark">“</span><p>Feel informed. Feel comfortable.<br/><em>Take care of your smile.</em></p><span className="quote-side">A SIMPLE PROMISE<br/>FOR EVERY VISIT</span></div></section>

      <section className="reviews section-pad" id="reviews"><div className="wrap"><div className="section-head"><div><SectionLabel>THE COMMUNITY'S VOICE</SectionLabel><h2>Kind words matter.</h2></div><div className="rating-large"><strong>4.8</strong><span><span className="stars">★★★★★</span><small>Google rating · 34 reviews</small></span></div></div>
        <div className="review-grid">{reviews.map((r,i)=><article className="review-card" key={i}><div className="stars">★★★★★</div><p>“{r.quote}”</p><small>{r.source}</small></article>)}</div>
        <p className="fineprint">These are summaries of publicly visible review themes, not verbatim patient testimonials. View the latest reviews on Google before publishing.</p>
      </div></section>

      <section className="visit section-pad" id="visit"><div className="wrap visit-grid"><div className="visit-copy"><SectionLabel>COME SAY HELLO</SectionLabel><h2>Your local dental<br/><em>clinic in Ghatlodia.</em></h2><p>Find Akshar Dental Clinic at Ankit Complex, Ghatlodia. Call ahead to confirm the dentist's availability and your preferred appointment time.</p>
          <div className="visit-detail"><MapPin/><span><b>Clinic address</b><small>Ankit Complex, Ghatlodia, Ahmedabad, Gujarat 380061</small></span></div>
          <div className="visit-detail"><Phone/><span><b>Call the clinic</b><small>+91 98249 35334</small></span></div>
          <div className="visit-detail"><Clock3/><span><b>Clinic hours</b><small>Monday – Saturday · 10:00 AM – 8:00 PM<br/>Please confirm timings before visiting.</small></span></div>
          <div className="visit-actions"><a className="btn-primary" href={`tel:${phone}`}>Call to book <Phone size={16}/></a><a className="btn-outline" href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16}/></a></div>
        </div><div className="map-card"><div className="map-art"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-road road-three"/><div className="map-pin"><MapPin size={26}/></div><div className="map-label">AKSHAR DENTAL CLINIC<small>GHATLODIA · AHMEDABAD</small></div></div><a href={mapsUrl} target="_blank" rel="noreferrer" className="map-open">Get directions on Google Maps <ArrowUpRight size={16}/></a></div></div></section>

      <section className="final-cta"><div className="wrap final-inner"><div><SectionLabel>LET'S TAKE THE FIRST STEP</SectionLabel><h2>Have a dental concern?<br/><em>Let's talk.</em></h2></div><a className="btn-light" href={`tel:${phone}`}>Call Akshar Dental Clinic <ArrowUpRight size={17}/></a></div></section>
      <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>+</span></span><span>AKSHAR <small>DENTAL CLINIC</small></span></a><p>Thoughtful dental care in<br/>Ghatlodia, Ahmedabad.</p><div className="footer-links"><a href="#care">Treatments</a><a href="#approach">Our approach</a><a href="#visit">Find us</a><a href={`tel:${phone}`}>Call clinic</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Akshar Dental Clinic. All rights reserved.</span><span>Designed with care · Ahmedabad</span></div></footer>
      <a className="floating-call" href={`tel:${phone}`} aria-label="Call Akshar Dental Clinic"><Phone size={19}/><span>Call clinic</span></a>
    </main>
  );
}
