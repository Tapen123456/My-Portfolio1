import "./App.css";
import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from "react-router";

/* =====================================================
   AAFNO DETAILS YAHA BADALNUS
   ===================================================== */
const name = "Tapen Neupane";
const job = "Website Designer & Developer";
const email = "neupanetapendra50@gmail.com";
const photo = import.meta.env.BASE_URL + "tapen1111.jpg";
const tagline =
  "I design and build fast, clean websites that help small businesses look professional and get more customers online.";

const services = [
  {
    title: "Business websites",
    text: "A complete website for your shop, restaurant or service, with pages for your products, prices and contact details.",
  },
  {
    title: "Landing pages",
    text: "A single focused page for a product launch, an event or an offer, built to turn visitors into customers.",
  },
  {
    title: "Website redesign",
    text: "Already have a website that looks old or breaks on phones? I rebuild it to be modern, fast and mobile friendly.",
  },
];

// Yaha aafno sachchai project haru matra halnus
const projects = [
  {
    title: "School Management System",
    type: "Web application",
    text: "A system that helps schools manage students, teachers, classes and exams from one dashboard.",
    features: ["Student and teacher records", "Daily attendance tracking", "Exam results and report cards"],
    tags: ["Django", "Python", "HTML/CSS"],
    link: "",
  },
  {
    title: "Restaurant Website",
    type: "Business website",
    text: "A modern website for a restaurant to show its menu, opening hours and location.",
    features: ["Online menu with prices", "Table booking form", "Map and contact details"],
    tags: ["React", "CSS"],
    link: "",
  },
  {
    title: "Bookshelf",
    type: "Web app",
    text: "A book collection app where readers can browse books and write reviews.",
    features: ["Book list with details", "Reader reviews", "Clean, simple pages"],
    tags: ["Python", "API", "CSS"],
    link: "",
  },
  {
    title: "Personal Portfolio",
    type: "Portfolio",
    text: "This website: a multi-page portfolio that works on every screen size.",
    features: ["Multiple pages with React Router", "Mobile friendly menu", "Fast and lightweight"],
    tags: ["React", "React Router", "CSS"],
    link: "",
  },
];

const steps = [
  ["Talk", "We discuss your business, your customers and what the website needs to do."],
  ["Design", "I prepare the layout and look, and we adjust it until you are happy."],
  ["Build", "I turn the design into a working website that is fast and mobile friendly."],
  ["Launch", "Your website goes live, and I help with changes after launch."],
];

const tools = ["HTML", "CSS", "JavaScript", "React", "React Router", "Python", "Django", "Git"];

/* ===================================================== */

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Services() {
  return (
    <section>
      <div className="section-head">
        <h2>Services</h2>
        <p>What I can build for you.</p>
      </div>
      <div className="grid">
        {services.map((s) => (
          <article className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectList() {
  return (
    <div className="projects">
      {projects.map((p) => (
        <article className="project" key={p.title}>
          <div className="project-thumb">{p.title.charAt(0)}</div>
          <div className="project-body">
            <span className="project-type">{p.type}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            {p.features && (
              <ul className="features">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.link && (
              <a className="text-link" href={p.link} target="_blank" rel="noreferrer">
                Visit website
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function Process() {
  return (
    <section>
      <div className="section-head">
        <h2>How we work together</h2>
        <p>A simple process from first message to launch.</p>
      </div>
      <ol className="steps">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span className="step-num">{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="cta">
      <h2>Need a website for your business?</h2>
      <p>Tell me about your idea. I usually reply within one day.</p>
      <Link className="button light" to="/contact">
        Start a project
      </Link>
    </section>
  );
}

function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <p className="status">
            <span className="dot" /> Available for freelance work
          </p>
          <h1>{name}</h1>
          <p className="role">{job}</p>
          <p className="lead">{tagline}</p>
          <div className="row">
            <Link className="button" to="/projects">
              View my work
            </Link>
            <Link className="button outline" to="/contact">
              Get in touch
            </Link>
          </div>
        </div>
        <img className="photo" src={photo} alt={name} />
      </div>
      <Services />
      <section>
        <div className="section-head">
          <h2>Recent work</h2>
          <Link className="text-link" to="/projects">
            See all projects
          </Link>
        </div>
        <ProjectList />
      </section>
      <Process />
      <CallToAction />
    </>
  );
}

function About() {
  return (
    <>
      <div className="page-head">
        <h1>About me</h1>
        <p className="lead">
          I am a web developer who enjoys turning ideas into simple, useful websites. I focus on
          clean design, fast loading and pages that work well on phones, because that is where
          most customers visit from.
        </p>
      </div>
      <section>
        <div className="section-head">
          <h2>Tools I use</h2>
        </div>
        <div className="tags big">
          {tools.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <Process />
      <CallToAction />
    </>
  );
}

function Projects() {
  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
        <p className="lead">A selection of websites and apps I have designed and built.</p>
      </div>
      <ProjectList />
      <CallToAction />
    </>
  );
}

function Contact() {
  return (
    <div className="contact">
      <div>
        <h1>Let’s work together</h1>
        <p className="lead">
          Tell me what your business does and what kind of website you need. I will reply with
          ideas, a timeline and a price.
        </p>
      </div>
      <div className="contact-card">
        <p className="contact-label">Email me</p>
        <a className="contact-email" href={`mailto:${email}`}>
          {email}
        </a>
        <a className="button" href={`mailto:${email}?subject=Website%20project`}>
          Send an email
        </a>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header>
      <Link className="logo" to="/" onClick={close}>
        {name}
      </Link>
      <button
        className="menu-btn"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <nav className={open ? "open" : ""}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <NavLink to="/projects" onClick={close}>Projects</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="page-head">
                <h1>Page not found</h1>
                <Link className="button" to="/">Go to home</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer>
        <p>© 2026 {name}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </footer>
    </HashRouter>
  );
}
