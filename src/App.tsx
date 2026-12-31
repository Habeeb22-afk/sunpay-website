import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { FaBatteryFull, FaEnvelope, FaFacebookF, FaImage, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaPlug, FaSolarPanel, FaTools, FaUsers, FaVideo, FaWhatsapp } from "react-icons/fa";
import icon from "./assets/icon.png";
import hero from "./assets/hero.jpg";
import hero2 from "./assets/hero2.jpg";
import hero3 from "./assets/hero3.jpg";
import house from "./assets/house.jpg";
import team from "./assets/team.jpg";
import panel from "./assets/panel.jpg";
import cctv from "./assets/cctv.jpg";
import inverter from "./assets/inverter.jpg";
import array from "./assets/array.jpg";
import project1 from "./assets/project1.jpg";
import project2 from "./assets/project2.jpg";
import project3 from "./assets/project3.jpg";
import project4 from "./assets/project4.jpg";
import "./extra.css";

// ===== FILL THESE IN =====
const FORM_KEY = "71805abb-bdf6-462e-a033-2750a168cb0b";
const SOCIALS = [
  { url: "", label: "Facebook", icon: <FaFacebookF /> },
  { url: "https://www.instagram.com/sunpayintegratedpowersolutions/", label: "Instagram", icon: <FaInstagram /> },
];
// =========================

// Add real customer reviews here (with their permission), one per line, like:
// { name: "Customer name", stars: 5, text: "What they said." },
const CLIENT_REVIEWS: { name: string; stars?: number; text: string }[] = [
  { name: "Shukurat Busari", stars: 5, text: "Their work is so excellent 👏" },
  { name: "Victor Ako", stars: 5, text: "" },
  { name: "Alani Olanisebe", stars: 5, text: "Reliable service, good communication and quality work. Definitely a company worth recommending!" },
];

const EMAIL = "sunpayintegratedpower@gmail.com";
const REVIEWS = "https://g.page/r/Cb4ojqkhiEemEBM/review";
const wa = (t: string) => `https://wa.me/2348160465881?text=${encodeURIComponent(t)}`;
const Brand = () => (
  <span className="brand">
    <img src={icon} alt="" />
    <span><b>SUN-PAY</b><small>INTEGRATED POWER SOLUTIONS</small></span>
  </span>
);

const Socials = () => (
  <div className="socials">
    <a className="wa" href={wa("Hello Sun-Pay!")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
    {SOCIALS.map((s) => <a key={s.label} className={s.label.toLowerCase()} href={s.url || undefined} target="_blank" rel="noreferrer" aria-label={s.label}>{s.icon}</a>)}
  </div>
);

const pages = ["Home", "About", "Services", "Projects", "Testimonials", "FAQ", "Contact"];

const services = [
  { icon: <FaSolarPanel />, title: "Solar Panel Installation", text: "Panels mounted and wired to suit your roof." },
  { icon: <FaPlug />, title: "Inverter Installation", text: "Inverters sized for your appliances." },
  { icon: <FaBatteryFull />, title: "Battery Installation", text: "Storage for when the grid is off." },
  { icon: <FaTools />, title: "Solar System Maintenance", text: "Checks, cleaning and fault fixing." },
  { icon: <FaUsers />, title: "Solar Consultations", text: "Advice on the right system for your budget." },
  { icon: <FaVideo />, title: "CCTV Installation", text: "Cameras for your home or business." },
];
const projects = [
  { image: project3, cat: "Solar", title: "Rooftop solar installation" },
  { image: project2, cat: "Inverter", title: "Inverter and battery setup" },
  { image: project1, cat: "CCTV", title: "CCTV camera installation" },
  { image: project4, cat: "Inverter", title: "Inverter wiring and changeover" },
  { image: array, cat: "Solar", title: "Rooftop solar array" },
  { image: team, cat: "Solar", title: "Panel installation" },
  { image: panel, cat: "Solar", title: "Panel fitting" },
  { image: inverter, cat: "Inverter", title: "Inverter setup" },
  { image: cctv, cat: "CCTV", title: "CCTV installation" },
];
const faqs = [
  ["How much does a solar system cost?", "It depends on what you want to power. Send us your list of appliances for a quote."],
  ["Can solar run my air conditioner?", "It can, if the system is sized for it. Tell us the AC rating."],
  ["Do you maintain existing systems?", "Yes. Contact us with details of your system."],
];

const servicePhotos: Record<string, string[]> = {
  "Solar Panel Installation": [project3, array, team],
  "Inverter Installation": [project2, project4, inverter],
  "Battery Installation": [project2],
  "Solar System Maintenance": [panel, project3],
  "Solar Consultations": [team],
  "CCTV Installation": [project1, cctv],
};

function Services({ detailed = false }) {
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = picked === null ? null : services[picked];

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && setPicked(null);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  return (
    <section className="card services">
      <div className="intro">
        <h2 className="line">Our Services</h2>
        <p>Comprehensive solar solutions tailored to your needs.</p>
        {!detailed && <a className="more" href="#services">View All Services →</a>}
      </div>
      <div className="tiles">
        {services.map((s, i) => (
          <button type="button" key={s.title} className="tile" onClick={() => setPicked(i)}>
            {detailed && <img className="thumb" src={servicePhotos[s.title][0]} alt="" loading="lazy" />}
            {s.icon}<span>{s.title}</span>
            {detailed && <small>{s.text}</small>}
          </button>
        ))}
      </div>
      {chosen && createPortal(
        <div className="pop" role="dialog" aria-modal="true" aria-label={chosen.title} onClick={() => setPicked(null)}>
          <div className="pop-box" onClick={(e) => e.stopPropagation()}>
            <button className="pop-x" onClick={() => setPicked(null)} aria-label="Close">✕</button>
            <h2>{chosen.title}</h2>
            <p>{chosen.text}</p>
            <div className="pop-pics">
              {servicePhotos[chosen.title].map((src) => <img key={src} src={src} alt={chosen.title} />)}
            </div>
            <a className="btn" href={wa(`Hello Sun-Pay, I am interested in ${chosen.title}.`)} target="_blank" rel="noreferrer"><FaWhatsapp /> Ask about this service</a>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

const About = () => (
  <section className="about" style={{ backgroundImage: `linear-gradient(90deg,#071540 35%,#07154022),url(${house})` }}>
    <h2 className="line">About SUN-PAY</h2>
    <p>We are committed to delivering innovative and reliable solar energy solutions that power homes, businesses, industries and organisations across Nigeria.</p>
    <a className="btn" href="#about">Learn More →</a>
  </section>
);

const steps = [
  ["Tell us your needs", "Send us the appliances you want to power, or the area you want to secure."],
  ["Get advice and a quote", "We recommend a system that suits your needs and budget."],
  ["Installation", "Our team mounts, wires and tests your system."],
  ["Support", "Call or message us for maintenance and repairs."],
];

const AboutPage = () => (
  <div className="ab">
    <div className="ab-top" style={{ backgroundImage: `linear-gradient(90deg,#071540 30%,#07154066),url(${project3})` }}>
      <h1>Powering homes, industries and organisations with <em>clean energy</em></h1>
      <p>Solar, inverter, battery and CCTV installation in Lagos.</p>
    </div>
    <section className="ab-split">
      <div>
        <h2 className="line">Who we are</h2>
        <p>SUN-PAY Integrated Power Solutions Limited is a solar energy company in Lagos, Nigeria. We serve homes, businesses, industries and organisations, helping them deal with power cuts by installing solar panels, inverters and batteries.</p>
        <p>We also install CCTV cameras, so you can protect the property you power, and we maintain solar systems.</p>
        <p>From a family flat to a factory floor, every site uses power differently. That is why we start by asking what you need to run, then recommend a system to match.</p>
      </div>
      <img src={project2} alt="Inverter and battery installation" loading="lazy" />
    </section>
    <section>
      <h2 className="line">Who we serve</h2>
      <div className="ab-cards">
        {[
          ["Industries", "Factories, warehouses and production sites."],
          ["Organisations", "Schools, hospitals, places of worship, NGOs and public bodies."],
          ["Businesses", "Offices, shops, hotels and filling stations."],
          ["Homes and estates", "Flats, family houses and housing estates."],
        ].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
      </div>
    </section>
    <section className="ab-cards">
      <div><h3>Our Mission</h3><p>To make reliable, clean power easier to get for every Nigerian home, business, industry and organisation.</p></div>
      <div><h3>Our Vision</h3><p>A Nigeria where industry, work, study and family life do not stop when the grid does.</p></div>
      <div><h3>Our Values</h3><p>Safe work, honest advice and support after installation.</p></div>
    </section>
    <section>
      <h2 className="line">How we work</h2>
      <ol className="ab-steps">
        {steps.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
      </ol>
    </section>
    <section className="ab-cta">
      <h2>Ready for steady power?</h2>
      <a className="btn" href={wa("Hello Sun-Pay, I would like a quote.")} target="_blank" rel="noreferrer"><FaWhatsapp /> Get a Quote</a>
      <a className="btn" href="#projects">See our work</a>
    </section>
  </div>
);

function Projects({ all = false }) {
  const [at, setAt] = useState<number | null>(null);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.cat === cat);
  const move = (step: number) => setAt((i) => (i === null ? i : (i + step + list.length) % list.length));

  useEffect(() => {
    if (at === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAt(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [at, cat]);

  return (
    <section className="projects">
      <div className="head">
        <div><h2 className="line">Our Projects</h2><p>See some of our completed installations.</p></div>
        {!all && <a className="more" href="#projects">View All Projects →</a>}
      </div>
      {all && (
        <div className="filters">
          {["All", "Solar", "Inverter", "CCTV"].map((c) => <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      )}
      <div className="gallery">
        {list.slice(0, all ? list.length : 4).map((p, i) => (
          <figure key={p.title}><button className="shot" onClick={() => setAt(i)} aria-label={`View ${p.title}`}><img src={p.image} alt={p.title} loading="lazy" /></button><figcaption>{p.title}</figcaption></figure>
        ))}
      </div>
      {at !== null && createPortal(
        <div className="viewer" role="dialog" aria-modal="true" onClick={() => setAt(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img key={at} src={list[at].image} alt={list[at].title} />
            <figcaption>{list[at].title}</figcaption>
            <div>
              <button onClick={() => move(-1)} aria-label="Previous">‹</button>
              <button onClick={() => setAt(null)} aria-label="Close">✕</button>
              <button onClick={() => move(1)} aria-label="Next">›</button>
            </div>
          </figure>
        </div>,
        document.body
      )}
    </section>
  );
}

const PROFILE = "https://g.page/r/Cb4ojqkhiEemEBM";

function Reviews({ full = false }) {
  const to = full ? PROFILE : "#testimonials";
  const tab = full ? "_blank" : undefined;
  const [n, setN] = useState(0);
  const total = CLIENT_REVIEWS.length;

  useEffect(() => {
    const timer = window.setTimeout(() => setN((n + 1) % total), 6000);
    return () => window.clearTimeout(timer);
  }, [n, total]);

  const r = CLIENT_REVIEWS[n];

  return (
    <div className="reviews rv">
      <div>
        <h2>What Our Clients Say</h2>
        <p>Real feedback from our customers.</p>
        <p className="rv-stars">★★★★★</p>
        <a className="more" href={to} target={tab} rel="noreferrer">{full ? "See us on Google" : "View all reviews"} →</a>
      </div>
      <div className="rv-card">
        <a key={n} className="rv-body" href={to} target={tab} rel="noreferrer">
          <span className="rv-face">{r.name[0]}</span>
          <span>
            {r.stars && <span className="rv-stars">{"★".repeat(r.stars)}</span>}
            {r.text && <q>{r.text}</q>}
            <b>— {r.name}</b>
          </span>
        </a>
        <div className="rv-nav">
          <button onClick={() => setN((n - 1 + total) % total)} aria-label="Previous review">‹</button>
          {CLIENT_REVIEWS.map((c, i) => <button key={c.name} className={i === n ? "dot on" : "dot"} onClick={() => setN(i)} aria-label={`Review ${i + 1}`} />)}
          <button onClick={() => setN((n + 1) % total)} aria-label="Next review">›</button>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  function share(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(wa(`My Sun-Pay review (${d.get("stars")} of 5) from ${d.get("name")}: ${d.get("review")}`), "_blank");
  }

  return (
    <div className="page">
      <Reviews full />
      <p><a className="btn" href={REVIEWS} target="_blank" rel="noreferrer">Write a review on Google →</a></p>
      <form className="card review-form" onSubmit={share}>
        <h2 className="line">Share your experience</h2>
        <input name="name" placeholder="Your name or organisation" aria-label="Your name" required />
        <select name="stars" aria-label="Rating">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}
        </select>
        <textarea name="review" rows={4} placeholder="Tell us how we did" aria-label="Your review" required />
        <button className="btn"><FaWhatsapp /> Send on WhatsApp</button>
      </form>
    </div>
  );
}

const Details = () => (
  <ul className="details">
    <li><FaPhoneAlt /><a href="tel:+2348160465881">+234 816 046 5881</a></li>
    <li><FaEnvelope /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
    <li><FaMapMarkerAlt />Lagos, Nigeria</li>
    <li><Socials /></li>
  </ul>
);

const Cta = () => (
  <section className="cta">
    <div>
      <h2 className="line">Need a Solar Solution?</h2>
      <p>Let’s power your future together.</p>
      <a className="btn" href="#contact">Contact Us →</a>
    </div>
    <Details />
  </section>
);

function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", FORM_KEY);
    data.append("subject", "New message from the Sun-Pay website");
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error();
      form.reset();
      setStatus("Thank you! Your message has been sent.");
    } catch {
      setStatus("Message not sent. Please call or WhatsApp us on +234 816 046 5881.");
    }
    setSending(false);
  }

  return (
    <section className="contact-page">
      <div className="cta">
        <div><h2 className="line">Contact Us</h2><p>Tell us what you need to power.</p></div>
        <Details />
      </div>
      <form className="card" onSubmit={send}>
        <input name="name" placeholder="Your name" aria-label="Your name" required />
        <input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required />
        <input name="email" type="email" placeholder="Email address" aria-label="Email address" required />
        <select name="service" aria-label="Service">
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
        <textarea name="message" rows={5} placeholder="Your message" aria-label="Your message" required />
        <input type="checkbox" name="botcheck" hidden />
        <button className="btn" disabled={sending}>{sending ? "Sending..." : "Send Message"}</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}

const slides = [hero, hero2, hero3];

export default function App() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    slides.forEach((src) => { new Image().src = src; });
    const timer = window.setInterval(() => setSlide((n) => (n + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const [hash, setHash] = useState(window.location.hash);
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const scrolled = () => setScrollY(window.scrollY);
    scrolled();
    window.addEventListener("scroll", scrolled, { passive: true });
    return () => window.removeEventListener("scroll", scrolled);
  }, []);

  useEffect(() => {
    const change = () => { setHash(window.location.hash); setOpen(false); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  const page = hash.slice(1) || "home";
  const links = pages.map((p) => (
    <a key={p} href={`#${p.toLowerCase()}`} className={page === p.toLowerCase() ? "active" : ""}>{p}</a>
  ));

  return (
    <>
      <header className={`${page === "home" ? "over" : ""} ${scrollY > 40 ? "stuck" : ""}`}>
        <div className="bar">
          <a href="#home"><Brand /></a>
          <nav className={open ? "open" : ""}>{links}</nav>
          <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</button>
        </div>
        <a className="btn quote-btn" href={wa("Hello Sun-Pay, I would like a quote.")} target="_blank" rel="noreferrer"><FaWhatsapp /> Get a Quote</a>
      </header>

      <main key={page} className={page === "home" ? "" : "wm"}>
        {page === "home" && (
          <>
            <div className="hero">
              <img key={slide} className="hero-img slide" src={slides[slide]} alt="Sun-Pay solar and CCTV installation" />
              <div className="hero-text">
                <span className="tag">Clean Energy. Brighter Future.</span>
                <h1>Power Your World with <em>SUN-PAY</em></h1>
                <p>Reliable solar solutions for homes, businesses, industries and organisations. Go green, save more, and enjoy uninterrupted power.</p>
                <a className="btn" href="#services">Explore Our Services →</a>
                <a className="btn outline" href="#projects"><FaImage /> View Our Projects</a>
              </div>
            </div>
            <Services />
            <section className="home-extra">
              <h2 className="line">Built for every scale</h2>
              <div className="ab-cards">
                {[
                  ["🏭", "Industries", "Power for factories and warehouses."],
                  ["🏛️", "Organisations", "Schools, hospitals and places of worship."],
                  ["🏢", "Businesses", "Offices, shops and hotels."],
                  ["🏠", "Homes", "Flats, houses and estates."],
                ].map(([mark, title, text]) => <div key={title}><span className="mark">{mark}</span><h3>{title}</h3><p>{text}</p></div>)}
              </div>
            </section>
            <div className="row first"><About /><Projects /></div>
            <section className="home-extra">
              <h2 className="line">How we work</h2>
              <ol className="ab-steps">
                {steps.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
              </ol>
            </section>
            <div className="row second"><Reviews /><Cta /></div>
          </>
        )}
        {page === "about" && <AboutPage />}
        {page === "services" && <Services detailed />}
        {page === "projects" && <div className="page"><Projects all /></div>}
        {page === "testimonials" && <Testimonials />}
        {page === "faq" && (
          <div className="page">
            <h2 className="line">Frequently Asked Questions</h2>
            {faqs.map(([q, a]) => <details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        )}
        {page === "contact" && <Contact />}
      </main>

      <footer>
        <div className="foot">
          <Brand />
          <div className="links">{links}</div>
          <Socials />
          <i>Clean Energy. Brighter Future.</i>
        </div>
        <p>© 2026 SUN-PAY INTEGRATED POWER SOLUTIONS. All rights reserved.</p>
      </footer>
      {scrollY > 400 && (
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>
      )}
      <a className="float" href={wa("Hello Sun-Pay!")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp /></a>
    </>
  );
}
