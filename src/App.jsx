import Deck from "./Deck";
import "./motion.css";
import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiArrowDownRight,
  FiArrowUp,
  FiArrowDown,
  FiDownload,
  FiMail,
  FiMenu,
  FiX,
  FiGlobe,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";

const email = "mailto:mohdhusamuddin2005@gmail.com";
const github = "https://github.com/Husam26";
const projects = [
  {
    name: "Agentforce Health",
    repo: "OncoAssist-Agentforce-Healthcare",
    tag: "01 / Healthcare AI",
    stack: "Salesforce · Agentforce · Einstein AI · Flows",
    intro:
      "A single view of patient vitals and prescription history for doctors.",
    detail:
      "I built a query assistant that answers questions using live patient records. Prescription scans surface previous antibiotic use across clinics, while Salesforce Flows flag abnormal readings for review.",
    note: "1st place at the Salesforce Hyderabad Hackathon",
  },
  {
    name: "WELTH",
    repo: "welth",
    tag: "02 / Personal finance",
    stack: "Next.js · PostgreSQL · Prisma · Gemini",
    intro:
      "A finance tracker that turns a receipt photo into a categorized expense.",
    detail:
      "I used Gemini to read the merchant, date, amount and category from receipts. Transactions feed interactive income and spending charts. When spending crosses a budget threshold, the app sends an email alert.",
    note: "Clerk authentication and Arcjet rate limiting",
  },
  {
    name: "IoT Health",
    repo: "IOT-Health",
    tag: "03 / Real-time systems",
    stack: "React · Node.js · Python · Recharts",
    intro: "A live dashboard that brings four vital signs into one timeline.",
    detail:
      "Every three seconds the pipeline ingests heart rate, blood oxygen, blood pressure and temperature. I connected Node.js to a Python model to estimate hypoxia and sepsis risk, then charted changes over time with alerts for unusual readings.",
    note: "New sensor readings every 3 seconds",
  },
];
function Clock() {
  const [date, set] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock micro">
      <FiGlobe size={17} /> Hyderabad, IN &nbsp;/&nbsp;{" "}
      {date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      })}
    </span>
  );
}
function Links() {
  return (
    <div className="links">
      <a href={github} aria-label="GitHub">
        <FaGithub />
      </a>
      <a
        href="https://www.linkedin.com/in/mohdhusamuddin/"
        aria-label="LinkedIn"
      >
        <FaLinkedinIn />
      </a>
      <a href={email} aria-label="Email">
        <FiMail />
      </a>
    </div>
  );
}
function Hero({ paused, onToggle }) {
  const [open, menu] = useState(false);
  return (
    <div id="top">
      <header>
        <a className="brand" href="#top" aria-label="Home">
          MH<span>.</span>
        </a>
        <nav className={open ? "open" : ""} onClick={() => menu(false)}>
          {["Work", "Experience", "About"].map((x) => (
            <a key={x} href={"#" + x.toLowerCase()}>
              {x}
            </a>
          ))}
        </nav>
        <a className="pill talk" href="#contact" onClick={() => menu(false)}>
          Let's talk <FiArrowUpRight />
        </a>
        <button
          className="toggle"
          aria-expanded={open}
          aria-label="Navigation"
          onClick={() => menu(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </header>
      <div className="hero">
        <div className="copy">
          <div className="micro role">
            <i /> Software Engineer
          </div>
          <h1 aria-label="Mohd Husamuddin">
            {["Mohd", "Husamuddin"].map((word, j) => (
              <span style={{ color: "inherit", display: "block" }} key={word}>
                {[...word].map((letter, i) => (
                  <b aria-hidden="true" key={i} style={{ "--n": i + 4 * j }}>
                    {letter}
                  </b>
                ))}
                {j === 1 && <span>.</span>}
              </span>
            ))}
          </h1>
          <p>
            I'm a full-stack developer in Hyderabad. I build EV charging
            software and award-winning AI tools for healthcare.
          </p>
          <div className="actions">
            <a className="pill primary" href="#work">
              View work <FiArrowDownRight />
            </a>
            <a
              className="resume"
              href="/resume.pdf"
              download="Mohd_Husamuddin_Resume.pdf"
            >
              <FiDownload /> Resume
            </a>
          </div>
        </div>
        <Deck paused={paused} onToggle={onToggle} />
      </div>
      <div className="base">
        <Links />
        <a className="scroll micro" href="#work">
          <FiArrowDown /> Scroll to explore
        </a>
        <Clock />
      </div>
    </div>
  );
}
function Graphic({ index }) {
  return (
    <svg viewBox="0 0 360 260" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) =>
        index === 0 ? (
          <ellipse
            key={i}
            style={{ "--n": i }}
            cx="180"
            cy="130"
            rx="102"
            ry="40"
          />
        ) : index === 1 ? (
          <rect
            key={i}
            style={{ "--n": i }}
            x={50 + i * 2.5}
            y={87 - i * 1.6}
            width="174"
            height="105"
            rx="13"
          />
        ) : (
          <path
            key={i}
            style={{ "--n": i }}
            d={
              "M0 " +
              (105 + i * 2) +
              " Q80 " +
              (100 + i * 4) +
              " 110 " +
              (115 + i * 2) +
              " T155 " +
              (90 + i * 3) +
              " L180 " +
              (14 + i * 4) +
              " L202 " +
              (145 + i * 3) +
              " Q224 " +
              (73 + i * 2) +
              " 248 " +
              (100 + i * 2) +
              " T360 " +
              (110 + i * 2)
            }
          />
        ),
      )}
    </svg>
  );
}
function Work() {
  const dialog = useRef();
  const [project, select] = useState(projects[0]);
  return (
    <section id="work">
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="grid">
        {projects.map((p, i) => (
          <button
            key={p.name}
            className="project"
            onPointerMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--ry",
                ((e.clientX - box.left) / box.width - 0.5) * 22 + "deg",
              );
              e.currentTarget.style.setProperty(
                "--rx",
                ((e.clientY - box.top) / box.height - 0.5) * -20 + "deg",
              );
            }}
            onClick={() => {
              select(p);
              dialog.current.showModal();
            }}
          >
            <Graphic index={i} />
            <small className="micro">{p.tag}</small>
            <strong>
              {p.name}
              <FiArrowUpRight />
            </strong>
            {p.intro}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
          <small className="micro">{project.tag}</small>
          <h3 id="title">{project.name}</h3>
          <b>{project.note}</b>
          <p>{project.detail}</p>
          <p>{project.stack}</p>
          <a className="pill" href={github + "/" + project.repo}>
            View on GitHub <FiArrowUpRight />
          </a>
        </article>
      </dialog>
    </section>
  );
}
function App() {
  const [paused, setPaused] = useState(false);
  return (
    <main className={paused ? "paused" : ""}>
      <Hero paused={paused} onToggle={() => setPaused((p) => !p)} />
      <Work />
      <section id="experience">
        <h2>
          Experience<span>.</span>
        </h2>
        <div className="row">
          <small className="micro">Jan — Apr 2026</small>
          <div>
            <h3>Zenix Automotive</h3>
            <b>Full-Stack Developer Intern</b>
            <p>
              I shipped booking, wallet payments and host dashboards for a live
              EV charging platform. I built 20+ REST endpoints and cut page load
              times by about 40% with code splitting and lazy loading.
            </p>
          </div>
        </div>
        <div className="row">
          <small className="micro">Jun — Aug 2024</small>
          <div>
            <h3>SmartBridge</h3>
            <b>Salesforce Developer &amp; Admin Intern</b>
            <p>
              I automated support workflows with Flows and Apex triggers,
              reducing manual case handling by about 30%. I also built Lightning
              components and an AI support agent for Service Cloud.
            </p>
          </div>
        </div>
      </section>
      <section id="about">
        <h2>
          About me<span>.</span>
        </h2>
        <div className="row">
          <small className="micro">Hyderabad / India</small>
          <div>
            <h3>Computer science, class of 2027</h3>
            <p>
              I'm finishing my B.Tech at Vardhaman College of Engineering with
              an 8.8/10 CGPA. My IEEE publication, “Zero Waste Network,”
              explores how a web platform can connect waste collection,
              recycling and resale.
            </p>
            <b>My toolkit</b>
            <p>
              React, Next.js, Node.js, Express, PostgreSQL, MongoDB, Python,
              Java and Salesforce. I'm also a Salesforce Certified Agentforce
              Specialist and a Trailhead Double Star Ranger.
            </p>
          </div>
        </div>
      </section>
      <footer id="contact">
        <div className="micro role">
          <i /> Get in touch
        </div>
        <a href={email}>
          Let's talk
          <FiArrowUpRight />
        </a>
        <a href={email}>{email.slice(7)}</a>
        <div className="base">
          <Links />
          <a className="micro" href="#top">
            Back to top <FiArrowUp />
          </a>
        </div>
      </footer>
    </main>
  );
}
export default App;
