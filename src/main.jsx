import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Factory,
  Gauge,
  Mail,
  MapPin,
  Phone,
  Send,
  Settings,
  ShieldCheck,
  Wrench
} from "lucide-react";
import "./styles.css";

const api = {
  async get(path) {
    const response = await fetch(`/api/${path}`);
    if (!response.ok) throw new Error(`Failed to load ${path}`);
    return response.json();
  },
  async post(path, body) {
    const response = await fetch(`/api/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");
    return data;
  }
};

function App() {
  const [company, setCompany] = useState(null);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [processSteps, setProcessSteps] = useState([]);
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    projectType: "Sugar turnkey project",
    message: ""
  });
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get("company"),
      api.get("services"),
      api.get("projects"),
      api.get("metrics"),
      api.get("process")
    ]).then(([companyData, serviceData, projectData, metricData, processData]) => {
      setCompany(companyData);
      setServices(serviceData);
      setProjects(projectData);
      setMetrics(metricData);
      setProcessSteps(processData);
    });
  }, []);

  const projectOptions = useMemo(
    () => [
      "Sugar turnkey project",
      "Distillery turnkey project",
      "Equipment manufacturing",
      "Erection and commissioning",
      "Maintenance or upgrade"
    ],
    []
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setNotice("");

    try {
      await api.post("inquiries", form);
      setNotice("Inquiry recorded. The project team can now review and respond.");
      setForm({
        name: "",
        companyName: "",
        phone: "",
        email: "",
        projectType: projectOptions[0],
        message: ""
      });
    } catch (error) {
      setNotice(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!company) {
    return <main className="loading">Loading engineering workspace...</main>;
  }

  return (
    <main>
      <nav className="topbar">
        <a className="brand" href="#home" aria-label="R. A. Engineering Works home">
          <Factory aria-hidden="true" />
          <span>{company.name}</span>
        </a>
        <div className="navlinks" aria-label="Primary navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">Turnkey industrial engineering</p>
          <h1>{company.name}</h1>
          <p className="lede">{company.tagline}</p>
          <p className="summary">{company.summary}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#contact">
              Discuss a project <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="secondary-action" href="#capabilities">
              View capabilities
            </a>
          </div>
        </div>
        <IndustrialScene />
      </section>

      <section className="metric-band" aria-label="Company highlights">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className="section" id="capabilities">
        <div className="section-heading">
          <p className="eyebrow">Core capabilities</p>
          <h2>Engineering, manufacturing, and site delivery under one workflow.</h2>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              {index === 0 && <Gauge aria-hidden="true" />}
              {index === 1 && <Settings aria-hidden="true" />}
              {index === 2 && <Wrench aria-hidden="true" />}
              {index === 3 && <ShieldCheck aria-hidden="true" />}
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-band">
        <div className="section-heading compact">
          <p className="eyebrow">Delivery model</p>
          <h2>From first survey to commissioned plant.</h2>
        </div>
        <ol className="process-list">
          {processSteps.map((step) => (
            <li key={step}>
              <CheckCircle2 aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Project dashboard</p>
          <h2>Representative work streams for plant owners and operators.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span>{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.scope}</p>
              <strong>{project.status}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">Start a technical conversation</p>
          <h2>Send project requirements to the engineering desk.</h2>
          <ul>
            <li>
              <Phone aria-hidden="true" />
              <span>{company.phone}</span>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <span>{company.email}</span>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <span>{company.location}</span>
            </li>
          </ul>
        </div>
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
            />
          </label>
          <label>
            Company
            <input
              value={form.companyName}
              onChange={(event) => setForm({ ...form, companyName: event.target.value })}
            />
          </label>
          <label>
            Phone
            <input
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label className="full">
            Project type
            <select
              value={form.projectType}
              onChange={(event) => setForm({ ...form, projectType: event.target.value })}
            >
              {projectOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="full">
            Requirement
            <textarea
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              required
              rows="5"
            />
          </label>
          <button className="submit-button" disabled={loading} type="submit">
            <Send size={18} aria-hidden="true" />
            {loading ? "Submitting..." : "Submit inquiry"}
          </button>
          {notice && <p className="form-notice">{notice}</p>}
        </form>
      </section>
    </main>
  );
}

function IndustrialScene() {
  return (
    <div className="scene-wrap" aria-label="Sugar and distillery plant illustration">
      <svg className="plant-scene" viewBox="0 0 760 520" role="img">
        <title>Industrial sugar and distillery process plant</title>
        <defs>
          <linearGradient id="tank" x1="0" x2="1">
            <stop offset="0" stopColor="#a8b5bf" />
            <stop offset="0.5" stopColor="#f3f6f8" />
            <stop offset="1" stopColor="#788894" />
          </linearGradient>
          <linearGradient id="steel" x1="0" x2="1">
            <stop offset="0" stopColor="#384654" />
            <stop offset="1" stopColor="#778492" />
          </linearGradient>
        </defs>
        <rect x="20" y="420" width="720" height="26" rx="6" fill="#34404c" />
        <rect x="78" y="260" width="185" height="160" rx="6" fill="#6d7d89" />
        <rect x="96" y="282" width="55" height="86" fill="#e8eef2" />
        <rect x="170" y="282" width="55" height="86" fill="#e8eef2" />
        <path d="M65 260 L158 190 L275 260 Z" fill="#b74834" />
        <rect x="310" y="150" width="105" height="270" rx="42" fill="url(#tank)" />
        <rect x="330" y="128" width="65" height="34" rx="8" fill="#667582" />
        <rect x="465" y="110" width="128" height="310" rx="48" fill="url(#tank)" />
        <rect x="498" y="82" width="62" height="42" rx="10" fill="#667582" />
        <rect x="622" y="205" width="52" height="215" rx="18" fill="#9aa7b0" />
        <rect x="640" y="94" width="16" height="120" fill="#52616e" />
        <path d="M650 96 C692 122 700 155 671 183" fill="none" stroke="#52616e" strokeWidth="12" />
        <path d="M252 292 H310 M415 284 H465 M593 260 H622" stroke="#e3a546" strokeWidth="14" strokeLinecap="round" />
        <path d="M122 420 V378 H648 V420" stroke="url(#steel)" strokeWidth="12" fill="none" />
        <g stroke="#2f3c48" strokeWidth="8">
          <path d="M340 420 L410 150" />
          <path d="M410 420 L340 150" />
          <path d="M492 420 L585 125" />
          <path d="M585 420 L492 125" />
        </g>
        <circle cx="352" cy="345" r="16" fill="#2f6f73" />
        <circle cx="527" cy="360" r="16" fill="#2f6f73" />
        <rect x="62" y="448" width="650" height="10" fill="#e3a546" />
        <g fill="#dde5ea">
          <circle cx="664" cy="76" r="12" opacity="0.85" />
          <circle cx="694" cy="54" r="18" opacity="0.55" />
          <circle cx="724" cy="38" r="24" opacity="0.35" />
        </g>
      </svg>
      <div className="scene-status">
        <ClipboardList aria-hidden="true" />
        <span>Live inquiry intake connected to Express API</span>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
