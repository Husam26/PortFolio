import { useRef } from "react";
import { FiFileText, FiX } from "react-icons/fi";
export default function Resume({ linkedin, github, email }) {
  const dialog = useRef();
  return (
    <>
      <button
        className="resume"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          dialog.current.querySelector(".sheet").scrollTop = 0;
        }}
      >
        <FiFileText />
        View resume
      </button>
      <dialog
        className="preview"
        ref={dialog}
        aria-labelledby="cvTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="cvBar">
          <span className="micro">
            <FiFileText /> Resume preview
          </span>
          <button
            aria-label="Close resume"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
        </div>
        <div className="sheet" tabIndex={0}>
          <h3 id="cvTitle">Mohd Husamuddin</h3>
          <strong>Software Engineer · Full-Stack Developer</strong>
          <p>
            Hyderabad, Telangana ·{" "}
            <span style={{ whiteSpace: "nowrap" }}>+91 99517 73894</span>
          </p>
          <div className="contacts">
            <a href={email}>{email.slice(7)}</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
          <h4>Summary</h4>
          <p>
            Final-year Computer Science undergraduate (CGPA 8.8/10) with two
            industry internships shipping production full-stack systems — a live
            EV charging platform and an AI healthcare platform that won 1st
            place at the Salesforce Hyderabad Hackathon. IEEE-published; strong
            across MERN, Next.js, and Salesforce.
          </p>
          <h4>Education</h4>
          <div className="entry">
            <strong>Vardhaman College of Engineering</strong>
            <small>2023 – 2027 (Expected)</small>
          </div>
          <p>B.Tech, Computer Science &amp; Engineering — Hyderabad</p>
          <p>CGPA: 8.8 / 10</p>
          <div className="entry">
            <strong>Narayana Junior College</strong>
            <small>2021 – 2023</small>
          </div>
          <p>Intermediate (MPC), TSBIE — Hyderabad</p>
          <p>98%</p>
          <h4>Technical skills</h4>
          <p>
            <b>Languages</b> Java, JavaScript (ES6+), Python, SQL, Apex
          </p>
          <p>
            <b>Frontend</b> React.js, Next.js, Tailwind CSS, HTML5, CSS3
          </p>
          <p>
            <b>Backend</b> Node.js, Express.js, REST APIs, Socket.io, JWT
            Authentication
          </p>
          <p>
            <b>Databases</b> MongoDB, PostgreSQL (Supabase), MySQL, Prisma ORM
          </p>
          <p>
            <b>Salesforce</b> Apex, Lightning Web Components, Flows, Triggers,
            Service Cloud, Agentforce
          </p>
          <p>
            <b>Tools</b> Git, GitHub, Postman, Vercel, Netlify
          </p>
          <p>
            <b>Fundamentals</b> Data Structures &amp; Algorithms, OOP, DBMS,
            Operating Systems, Computer Networks, System Design
          </p>
          <h4>Professional experience</h4>
          <div className="entry">
            <strong>Full-Stack Developer Intern</strong>
            <small>Jan 2026 – Apr 2026</small>
          </div>
          <p>Zenix Automotive Pvt Ltd — Hyderabad</p>
          <p>Next.js · React · Node.js · Express · MongoDB · JWT · REST APIs</p>
          <ul>
            <li>
              Shipped a production EV charging platform serving live users —
              charger booking, host onboarding, and admin ops.
            </li>
            <li>
              Built secure JWT authentication and authorization, plus wallet and
              payment modules handling live transactions.
            </li>
            <li>
              Developed 20+ REST API endpoints and cut page load times by ~40%
              via code-splitting and lazy loading.
            </li>
            <li>
              Delivered real-time dashboards for charger utilization, booking
              trends, and host performance in Agile sprints.
            </li>
          </ul>
          <div className="entry">
            <strong>Salesforce Developer &amp; Admin Intern</strong>
            <small>Jun 2024 – Aug 2024</small>
          </div>
          <p>SmartBridge — Remote</p>
          <p>
            Apex · Lightning Web Components · Flows · Visualforce · Service
            Cloud
          </p>
          <ul>
            <li>
              Automated service workflows with Flows, Process Builder, and Apex
              Triggers — cut manual case handling by ~30%.
            </li>
            <li>
              Built dynamic Lightning Web Components, Visualforce pages, and an
              Apex-based AI support agent on Service Cloud.
            </li>
          </ul>
          <h4>Key projects</h4>
          <div className="entry">
            <strong>
              Agentforce — AI-Powered Healthcare Monitoring Platform
            </strong>
            <small>Hackathon Winner</small>
          </div>
          <p>Salesforce · Agentforce · Einstein AI · Flows</p>
          <ul>
            <li>
              Built an AI system tracking patient vitals, detecting health
              risks, and flagging antibiotic resistance patterns.
            </li>
            <li>
              Added Agentforce as a real-time query assistant for doctors over
              live patient and prescription data.
            </li>
            <li>
              Automated risk categorization (Low / Medium / High) on live vitals
              via Flows, with instant abnormal-reading alerts.
            </li>
            <li>
              Built OCR prescription upload to auto-extract medicines and
              surface prior antibiotic use across clinics.
            </li>
          </ul>
          <div className="entry">
            <strong>WELTH — AI-Based Personal Finance Platform</strong>
            <small>Full-Stack</small>
          </div>
          <p>Next.js 15 · PostgreSQL (Supabase) · Prisma · Gemini AI · Clerk</p>
          <ul>
            <li>
              Built a finance tracker on Prisma and PostgreSQL, secured with
              Clerk auth and Arcjet-powered API rate limiting.
            </li>
            <li>
              Integrated Gemini AI receipt scanning (OCR) to auto-extract
              amount, date, merchant, and category.
            </li>
            <li>
              Added budget alerts via Resend on threshold breaches, plus
              interactive Recharts income/expense dashboards.
            </li>
          </ul>
          <div className="entry">
            <strong>
              IoT Health — Real-Time Telemetry &amp; ML Diagnostics
            </strong>
            <small>Full-Stack + ML</small>
          </div>
          <p>React · Node.js · Python · Recharts · Tailwind CSS</p>
          <ul>
            <li>
              Engineered a real-time telemetry pipeline ingesting multi-sensor
              vitals (HR, SpO2, BP, Temp) every 3 seconds.
            </li>
            <li>
              Integrated a Python ML diagnostic engine via Node.js child
              processes to predict hypoxia and sepsis risk.
            </li>
            <li>
              Built animated trend charts with automated alerting on abnormal
              vital thresholds.
            </li>
          </ul>
          <h4>Achievements &amp; publications</h4>
          <ul>
            <li>
              1st Place + Cash Prize — Salesforce Hyderabad Hackathon, for the
              AI healthcare monitoring platform above.
            </li>
            <li>
              IEEE Research Publication — “Zero Waste Network,” a web platform
              for waste collection, recycling, and resale.
            </li>
            <li>
              3rd Place — Inter-College Hackathon, St. Francis College of
              Engineering; Smart India Hackathon national rounds.
            </li>
            <li>
              Salesforce Trailhead Double Star Ranger — elite ecosystem rank; AI
              &amp; Machine Learning Workshop at IIT Hyderabad.
            </li>
          </ul>
          <h4>Certifications</h4>
          <p>
            Salesforce Agentforce Specialist · Salesforce Generative AI
            (Microsoft &amp; LinkedIn) · ML Statistical Foundations (Wolfram
            &amp; LinkedIn) · Java Foundation (Infosys) · Network Administrator
            (Cisco)
          </p>
        </div>
      </dialog>
    </>
  );
}
