import { useState } from "react";

const STEPS = ["details", "generate", "result"];
const stepLabel = { details: "Your Info", generate: "Job Target", result: "Your Documents" };
const NAV_LINKS = ["Features", "Pricing", "FAQ"];
const BADGE_ITEMS = ["ATS Optimized", "Tailored to Job", "Instant Download"];

function Badge({ text }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      background: "rgba(99,102,241,.12)", color: "#818cf8",
      border: "1px solid rgba(99,102,241,.25)",
      borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600,
      letterSpacing: ".04em", textTransform: "uppercase"
    }}>{text}</span>
  );
}

function Label({ children }) {
  return (
    <label style={{ display: "block", fontSize: 12, fontWeight: 700, letterSpacing: ".08em",
      textTransform: "uppercase", color: "#94a3b8", marginBottom: 6 }}>
      {children}
    </label>
  );
}

function Input({ value, onChange, placeholder, style = {} }) {
  return (
    <input value={value} onChange={onChange} placeholder={placeholder}
      style={{
        width: "100%", background: "#0f172a", border: "1px solid #1e293b",
        borderRadius: 10, padding: "12px 14px", color: "#e2e8f0",
        fontSize: 14, outline: "none", boxSizing: "border-box",
        transition: "border-color .2s", ...style
      }}
      onFocus={e => e.target.style.borderColor = "#6366f1"}
      onBlur={e => e.target.style.borderColor = "#1e293b"}
    />
  );
}

function Textarea({ value, onChange, placeholder, rows = 5 }) {
  return (
    <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
      style={{
        width: "100%", background: "#0f172a", border: "1px solid #1e293b",
        borderRadius: 10, padding: "12px 14px", color: "#e2e8f0",
        fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box",
        fontFamily: "inherit", lineHeight: 1.6, transition: "border-color .2s"
      }}
      onFocus={e => e.target.style.borderColor = "#6366f1"}
      onBlur={e => e.target.style.borderColor = "#1e293b"}
    />
  );
}

function Button({ children, onClick, disabled, variant = "primary", style = {} }) {
  const base = {
    borderRadius: 10, padding: "13px 24px", fontWeight: 700, fontSize: 14,
    cursor: disabled ? "not-allowed" : "pointer", border: "none",
    transition: "all .2s", letterSpacing: ".02em", ...style
  };
  const variants = {
    primary: { background: disabled ? "#312e81" : "linear-gradient(135deg,#6366f1,#8b5cf6)",
      color: disabled ? "#6366f1" : "#fff", boxShadow: disabled ? "none" : "0 4px 20px rgba(99,102,241,.4)" },
    ghost: { background: "transparent", color: "#94a3b8", border: "1px solid #1e293b" },
    outline: { background: "transparent", color: "#6366f1", border: "1px solid #6366f1" },
  };
  return <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant] }}>{children}</button>;
}

function StepDot({ active, done, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{
        width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        background: done ? "#6366f1" : active ? "rgba(99,102,241,.2)" : "#0f172a",
        border: `2px solid ${done || active ? "#6366f1" : "#1e293b"}`,
        color: done ? "#fff" : active ? "#818cf8" : "#475569", fontSize: 13, fontWeight: 700,
        transition: "all .3s"
      }}>
        {done ? "✓" : active ? "●" : "○"}
      </div>
      <span style={{ fontSize: 11, color: active ? "#818cf8" : "#475569", fontWeight: 600, letterSpacing: ".05em" }}>
        {label}
      </span>
    </div>
  );
}

function ProgressBar({ step }) {
  const idx = STEPS.indexOf(step);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 40 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center" }}>
          <StepDot active={i === idx} done={i < idx} label={stepLabel[s]} />
          {i < STEPS.length - 1 && (
            <div style={{
              width: 60, height: 2, margin: "0 8px", marginBottom: 20,
              background: i < idx ? "#6366f1" : "#1e293b", transition: "background .3s"
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Button variant="ghost" onClick={copy} style={{ padding: "8px 16px", fontSize: 12 }}>
      {copied ? "✓ Copied" : "Copy"}
    </Button>
  );
}

function ResultCard({ title, content }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "16px 20px", borderBottom: expanded ? "1px solid #1e293b" : "none", cursor: "pointer" }}
        onClick={() => setExpanded(!expanded)}>
        <span style={{ fontWeight: 700, color: "#e2e8f0", fontSize: 15 }}>{title}</span>
        <div style={{ display: "flex", gap: 8 }}>
          {expanded && <CopyButton text={content} />}
          <Button variant="ghost" onClick={e => { e.stopPropagation(); setExpanded(!expanded); }}
            style={{ padding: "6px 12px", fontSize: 12 }}>
            {expanded ? "Collapse" : "Expand"}
          </Button>
        </div>
      </div>
      {expanded && (
        <div style={{ padding: "20px", whiteSpace: "pre-wrap", fontSize: 14, color: "#cbd5e1",
          lineHeight: 1.75, maxHeight: 420, overflowY: "auto" }}>
          {content}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState("details");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", location: "",
    summary: "", experience: "", education: "", skills: "",
    jobTitle: "", jobDescription: "", companyName: ""
  });
  const [result, setResult] = useState({ resume: "", coverLetter: "", atsScore: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const canProceedDetails = form.name && form.experience && form.skills;
  const canGenerate = form.jobTitle && form.jobDescription;

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const prompt = `You are an expert resume writer and career coach. Generate a tailored resume and cover letter for a job application.

CANDIDATE INFO:
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Location: ${form.location}
Professional Summary: ${form.summary}
Work Experience: ${form.experience}
Education: ${form.education}
Skills: ${form.skills}

TARGET JOB:
Job Title: ${form.jobTitle}
Company: ${form.companyName}
Job Description: ${form.jobDescription}

Please generate:
1. An ATS-optimized resume in clean plain text format (no markdown symbols like # or *). Use clear section headers like PROFESSIONAL SUMMARY, WORK EXPERIENCE, EDUCATION, SKILLS. Naturally incorporate key terms from the job description.
2. A compelling, personalized cover letter in plain text.
3. An ATS match score out of 100 with 2-3 specific tips to improve.

Format your response EXACTLY like this:
===RESUME===
[resume content here]
===COVER LETTER===
[cover letter content here]
===ATS ANALYSIS===
[score and tips here]`;

      // ✅ Calls YOUR secure backend — API key never exposed to users
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: prompt }] })
      });

      const data = await response.json();
      const text = data.content.map(b => b.text || "").join("");

      const resumeMatch = text.match(/===RESUME===([\s\S]*?)===COVER LETTER===/);
      const coverMatch = text.match(/===COVER LETTER===([\s\S]*?)===ATS ANALYSIS===/);
      const atsMatch = text.match(/===ATS ANALYSIS===([\s\S]*?)$/);

      setResult({
        resume: resumeMatch ? resumeMatch[1].trim() : text,
        coverLetter: coverMatch ? coverMatch[1].trim() : "",
        atsScore: atsMatch ? atsMatch[1].trim() : ""
      });
      setStep("result");
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#020817", fontFamily: "'Inter', system-ui, sans-serif", color: "#e2e8f0" }}>
      <nav style={{ borderBottom: "1px solid #0f172a", padding: "0 40px", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0,
        background: "rgba(2,8,23,.85)", backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8,
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 900, color: "#fff" }}>R</div>
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-.02em" }}>
            Resume<span style={{ color: "#818cf8" }}>AI</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map(l => (
            <span key={l} style={{ fontSize: 14, color: "#64748b", cursor: "pointer", transition: "color .2s" }}
              onMouseEnter={e => e.target.style.color = "#e2e8f0"}
              onMouseLeave={e => e.target.style.color = "#64748b"}>{l}</span>
          ))}
        </div>
        <Button variant="outline" style={{ padding: "8px 18px", fontSize: 13 }}>Sign in</Button>
      </nav>

      {step === "details" && (
        <div style={{ textAlign: "center", padding: "72px 20px 48px" }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
            {BADGE_ITEMS.map(b => <Badge key={b} text={b} />)}
          </div>
          <h1 style={{ fontSize: "clamp(32px, 6vw, 62px)", fontWeight: 900, letterSpacing: "-.04em",
            lineHeight: 1.1, margin: "0 0 20px",
            background: "linear-gradient(135deg,#e2e8f0 30%,#818cf8)", WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent" }}>
            Land your next job<br />in minutes, not days.
          </h1>
          <p style={{ color: "#64748b", fontSize: 18, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}>
            Paste your experience. Drop in the job description.<br />
            Get a tailored resume + cover letter — instantly.
          </p>
        </div>
      )}

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "0 20px 80px" }}>
        {step !== "details" && <ProgressBar step={step} />}

        {step === "details" && (
          <div style={{ background: "#0a1628", border: "1px solid #1e293b", borderRadius: 20, padding: "40px" }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>Your background</h2>
            <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 32px" }}>Fill in your details — the more you add, the better your resume.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div><Label>Full name *</Label><Input value={form.name} onChange={set("name")} placeholder="Alex Johnson" /></div>
              <div><Label>Email</Label><Input value={form.email} onChange={set("email")} placeholder="alex@email.com" /></div>
              <div><Label>Phone</Label><Input value={form.phone} onChange={set("phone")} placeholder="+1 555 000 0000" /></div>
              <div><Label>Location</Label><Input value={form.location} onChange={set("location")} placeholder="San Francisco, CA" /></div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <Label>Professional summary</Label>
              <Textarea value={form.summary} onChange={set("summary")} rows={3} placeholder="Brief overview of who you are and what you bring..." />
            </div>
            <div style={{ marginBottom: 16 }}>
              <Label>Work experience * (most recent first)</Label>
              <Textarea value={form.experience} onChange={set("experience")} rows={6}
                placeholder={`Senior Developer at Acme Corp (2021–present)\n- Led team of 5 engineers\n- Reduced load time by 40%\n\nJunior Developer at StartupXYZ (2019–2021)\n- Built REST APIs in Node.js...`} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              <div><Label>Education</Label><Textarea value={form.education} onChange={set("education")} rows={3} placeholder="B.S. Computer Science, UC Berkeley, 2019" /></div>
              <div><Label>Skills *</Label><Textarea value={form.skills} onChange={set("skills")} rows={3} placeholder="React, Node.js, Python, SQL, AWS..." /></div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button onClick={() => setStep("generate")} disabled={!canProceedDetails} style={{ minWidth: 160 }}>
                Next: Target Job →
              </Button>
            </div>
          </div>
        )}

        {step === "generate" && (
          <div style={{ background: "#0a1628", border: "1px solid #1e293b", borderRadius: 20, padding: "40px" }}>
            <ProgressBar step={step} />
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>Target job</h2>
            <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 32px" }}>Paste the job posting and we'll tailor everything to match.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div><Label>Job title *</Label><Input value={form.jobTitle} onChange={set("jobTitle")} placeholder="Senior Product Manager" /></div>
              <div><Label>Company name</Label><Input value={form.companyName} onChange={set("companyName")} placeholder="Google" /></div>
            </div>
            <div style={{ marginBottom: 32 }}>
              <Label>Job description *</Label>
              <Textarea value={form.jobDescription} onChange={set("jobDescription")} rows={10}
                placeholder="Paste the full job description here..." />
            </div>
            {error && (
              <div style={{ background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.3)",
                borderRadius: 10, padding: "12px 16px", color: "#f87171", fontSize: 14, marginBottom: 20 }}>
                {error}
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Button variant="ghost" onClick={() => setStep("details")}>← Back</Button>
              <Button onClick={generate} disabled={!canGenerate || loading} style={{ minWidth: 200 }}>
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #818cf8",
                      borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                    Generating…
                  </span>
                ) : "✦ Generate Resume & Cover Letter"}
              </Button>
            </div>
          </div>
        )}

        {step === "result" && (
          <div>
            <ProgressBar step={step} />
            {result.atsScore && (
              <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.15))",
                border: "1px solid rgba(99,102,241,.3)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em",
                  textTransform: "uppercase", color: "#818cf8", marginBottom: 8 }}>ATS Analysis</div>
                <div style={{ fontSize: 14, color: "#cbd5e1", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                  {result.atsScore}
                </div>
              </div>
            )}
            <ResultCard title="📄 Tailored Resume" content={result.resume} />
            {result.coverLetter && <ResultCard title="✉️ Cover Letter" content={result.coverLetter} />}
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32 }}>
              <Button variant="ghost" onClick={() => { setStep("generate"); setResult({ resume: "", coverLetter: "", atsScore: "" }); }}>
                ← Try a different job
              </Button>
              <Button onClick={() => { setStep("details"); setForm({ name:"",email:"",phone:"",location:"",summary:"",experience:"",education:"",skills:"",jobTitle:"",jobDescription:"",companyName:"" }); setResult({ resume:"",coverLetter:"",atsScore:"" }); }}>
                Start fresh
              </Button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        @keyframes spin { to { transform: rotate(360deg); } }
        textarea, input { font-family: 'Inter', system-ui, sans-serif !important; }
        ::placeholder { color: #334155 !important; }
      `}</style>
    </div>
  );
}
