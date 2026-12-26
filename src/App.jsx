import Deck from "./Deck";
import "./motion.css";
import "./collection.css";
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

function Bars({ count = 6 }) {
  return (
    <span className="bars" aria-hidden="true">
      {Array.from({ length: count }, (_, k) => (
        <b
          key={k}
          style={{
            "--k": k,
            "--peak":
              25 +
              Math.abs(Math.sin(k * 0.23) * 48 + Math.cos(k * 0.52) * 25) +
              "%",
          }}
        />
      ))}
    </span>
  );
}
function Sleeve({ index }) {
  return (
    <div aria-hidden="true" className={"album vol" + index}>
      <div className="wax">
        <span>✦</span>
      </div>
      <div className="jacket">
        <div className="stamp">
          MH RECORDS <span>✦</span> VOL. 0{index + 1}
        </div>
        <svg viewBox="0 0 320 320">
          {index === 0 ? (
            <g className="flower">
              {Array.from({ length: 12 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="160"
                  cy="86"
                  rx="34"
                  ry="72"
                  transform={"rotate(" + i * 30 + " 160 160)"}
                />
              ))}
              <circle cx="160" cy="160" r="63" fill="#ffea65" />
              <path
                fill="#211b35"
                d="M145 119h30v26h26v30h-26v26h-30v-26h-26v-30h26z"
              />
            </g>
          ) : index === 1 ? (
            <g>
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i} className="coin" style={{ "--k": i }}>
                  <ellipse
                    cx={106 + i * 14}
                    cy={248 - i * 25}
                    rx="99"
                    ry="42"
                    stroke="#ffeb63"
                    strokeWidth="4"
                  />
                  <ellipse
                    cx={106 + i * 14}
                    cy={248 - i * 25}
                    rx="66"
                    ry="26"
                    fill="none"
                    stroke="#ffeb63"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </g>
          ) : (
            <g>
              {Array.from({ length: 21 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 15 + 6}
                  y="24"
                  width="9"
                  height="272"
                  rx="4"
                  className="pulseLine"
                  style={{ "--k": i }}
                />
              ))}
            </g>
          )}
        </svg>
        <strong>{["AGENTFORCE", "WELTH", "IoT HEALTH"][index]}</strong>
      </div>
    </div>
  );
}
function Work() {
  const [index, set] = useState(0);
  const p = projects[index];
  const dialog = useRef();
  return (
    <section id="work">
      <div className="sectionLine micro">
        <span>01 / The record shelf</span>
        <span>03 releases</span>
      </div>
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="shelf">
        <button
          className="artwork"
          onClick={() => dialog.current.showModal()}
          aria-label={"Open " + p.name + " details"}
        >
          <Sleeve key={index} index={index} />
        </button>
        <div className="playlist">
          {projects.map((item, i) => (
            <button
              key={item.repo}
              className="track"
              aria-pressed={index === i}
              onClick={() => set(i)}
            >
              <span className="micro">
                {i === index ? <Bars /> : "0" + (i + 1)}
              </span>
              {item.name}
              <small className="micro">{item.tag.split("/ ")[1]}</small>
            </button>
          ))}
          <div key={p.repo} className="blurb" aria-live="polite">
            <p>{p.intro}</p>
            <button className="pill" onClick={() => dialog.current.showModal()}>
              Explore project <FiArrowUpRight />
            </button>
          </div>
        </div>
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
          <small className="micro">{p.tag}</small>
          <h3 id="title">{p.name}</h3>
          <b>{p.note}</b>
          <p>{p.detail}</p>
          <p>{p.stack}</p>
          <a className="pill" href={github + "/" + p.repo}>
            View on GitHub <FiArrowUpRight />
          </a>
        </article>
      </dialog>
    </section>
  );
}
const jobs = [
  [
    "Zenix Automotive",
    "Jan — Apr 2026",
    "Full-Stack Developer Intern",
    "I shipped charger booking, wallet payments and host dashboards for a live EV charging platform. I built 20+ REST endpoints and cut page load times by about 40% with code splitting and lazy loading.",
    "Next.js / Node.js / MongoDB",
  ],
  [
    "SmartBridge",
    "Jun — Aug 2024",
    "Salesforce Developer & Admin Intern",
    "I automated support workflows with Flows and Apex triggers, reducing manual case handling by about 30%. I also built Lightning components and an AI support agent for Service Cloud.",
    "Apex / LWC / Service Cloud",
  ],
];
function Experience() {
  return (
    <section id="experience" className="bleed">
      <div className="sectionLine micro">
        <span>02 / The tape archive</span>
        <span>2024 — 2026</span>
      </div>
      <h2>
        Experience<span>.</span>
      </h2>
      {jobs.map(([name, date, role, story, tools], i) => (
        <div className="job" key={name}>
          <div className="tapeBox" aria-hidden="true">
            <div className="tape">
              <div className="tapeLabel">
                <strong>{i ? "B" : "A"}</strong> {name}
                <span>MH</span>
              </div>
              <div className="tapeWindow">
                <div />
                <span />
                <div />
              </div>
              <div className="tapeFoot">
                ◀ &nbsp; TYPE I &nbsp; • &nbsp; STEREO &nbsp; ▶
              </div>
              <div className="tapeEdge" />
            </div>
          </div>
          <div>
            <small className="micro">{date}</small>
            <h3>{name}</h3>
            <b>{role}</b>
            <p>{story}</p>
            <small className="micro tools">{tools}</small>
          </div>
        </div>
      ))}
    </section>
  );
}
const channels = [
  [
    "Frontend",
    "React, Next.js, JavaScript, Tailwind CSS",
    "I built live dashboards for EV charger hosts to see bookings and utilization at a glance.",
  ],
  [
    "Backend",
    "Node.js, Express, PostgreSQL, MongoDB",
    "I designed APIs for booking chargers, authorizing users and processing wallet payments.",
  ],
  [
    "AI & ML",
    "Python, Gemini, Agentforce, Einstein AI",
    "My healthcare project won first place at the Salesforce Hyderabad Hackathon. Doctors can query live records and review prescription history.",
  ],
  [
    "Salesforce",
    "Apex, Lightning Web Components, Flows",
    "I’m a Salesforce Certified Agentforce Specialist and a Trailhead Double Star Ranger.",
  ],
];
function About() {
  const [active, tune] = useState(2);
  const [, tools, story] = channels[active];
  return (
    <section id="about">
      <div className="sectionLine micro">
        <span>03 / Liner notes</span>
        <span>Hyderabad, IN</span>
      </div>
      <div className="bio">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I'm finishing my B.Tech in computer science at Vardhaman College of
            Engineering, class of 2027. My current CGPA is 8.8/10.
          </p>
          <p>
            My IEEE publication, <strong>“Zero Waste Network,”</strong> explores
            how one platform can connect waste collection, recycling and resale.
          </p>
        </div>
        <div className="mixer">
          <div className="sectionLine micro">
            <span>Skill mixer</span>
            <span>CH / 0{active + 1}</span>
          </div>
          <div className="channels">
            {channels.map(([name], i) => (
              <button
                key={name}
                aria-pressed={active === i}
                onClick={() => tune(i)}
              >
                <span className="rail" />
                {name}
              </button>
            ))}
          </div>
          <div className="readout" aria-live="polite" key={active}>
            <strong>{tools}</strong>
            <p>{story}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
function App() {
  const [paused, setPaused] = useState(false);
  const toggle = () => setPaused((p) => !p);
  return (
    <main className={paused ? "paused" : ""}>
      <Hero paused={paused} onToggle={toggle} />
      <Work />
      <Experience />
      <About />
      <footer id="contact" className="bleed">
        <div className="sectionLine micro">
          <span>04 / Get in touch</span>
          <span>End of side B</span>
        </div>
        <a href={email}>
          Let’s talk <FiArrowUpRight />
        </a>
        <a href={email}>{email.slice(7)}</a>
        <Bars count={100} />
        <div className="base">
          <Links />
          <button className="micro" onClick={toggle}>
            {paused ? "▶ Play" : "Ⅱ Pause"} motion
          </button>
          <a className="micro" href="#top">
            Back to top <FiArrowUp />
          </a>
        </div>
      </footer>
    </main>
  );
}
export default App;
