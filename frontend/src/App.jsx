import { useEffect, useState } from "react";
import {
  Activity, ArrowUpRight, Bot, CheckCircle2, CircleAlert, Clock3,
  Command, FileText, ListTodo, LoaderCircle, Play, Sparkles, Zap
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const examples = [
  { label: "Create a task", prompt: "create task: call supplier", icon: ListTodo },
  { label: "Business report", prompt: "generate business report", icon: FileText },
  { label: "Overdue items", prompt: "show overdue items", icon: Clock3 }
];

export default function App() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${API}/health`)
      .then((res) => { if (!res.ok) throw new Error("API unavailable"); return res.json(); })
      .then(() => { if (active) setOnline(true); })
      .catch(() => { if (active) setOnline(false); });
    return () => { active = false; };
  }, []);

  async function runAgent(value = request) {
    const clean = value.trim();
    if (!clean || busy) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`${API}/agent/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request: clean })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "The request failed.");
      setResult(data);
      setHistory((items) => [{ ...data, id: Date.now() }, ...items].slice(0, 6));
      setRequest("");
    } catch (err) {
      setError(err.message === "Failed to fetch"
        ? "Can't reach the API. Start FastAPI on http://127.0.0.1:8000 and try again."
        : err.message);
    } finally {
      setBusy(false);
    }
  }

  const intentLabel = (intent) => ({
    create_task: "Task workflow", report: "Business report",
    overdue: "Overdue check", unknown: "Needs clarification"
  }[intent] || intent);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>flowpilot<span className="brand-dot">.</span></span></a>
        <div className="workspace"><span className="workspace-avatar">W</span><span><b>Workspace</b><small>Personal workspace</small></span><span className="chevron">⌄</span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#"><Activity size={17}/> Overview</a>
        <a className="nav-item" href="#run"><Bot size={17}/> Agent console</a>
        <a className="nav-item" href="#history"><Clock3 size={17}/> Run history</a>
        <div className="sidebar-bottom"><div className="status-line"><span className={online ? "status-dot" : "status-dot offline"} />{online ? "API connected" : "API disconnected"}</div><small>Rule-based automation · v0.1</small></div>
      </aside>

      <main className="main">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="top-actions"><span className="api-pill"><span className={online ? "status-dot" : "status-dot offline"} />{online ? "System operational" : "API offline"}</span><div className="avatar">KG</div></div></header>
        <div className="content">
          <section className="welcome"><div><div className="eyebrow"><Sparkles size={13}/> BUSINESS WORKSPACE</div><h1>Good to see you.</h1><p>Automate the busywork. Keep your business moving.</p></div><div className="date-chip"><Command size={14}/> Workflow engine</div></section>

          <section className="metric-grid">
            <article className="metric-card"><div className="metric-top"><span>Available workflows</span><span className="metric-icon purple"><Zap size={17}/></span></div><strong>03</strong><small><span className="positive">Ready</span> to execute</small></article>
            <article className="metric-card"><div className="metric-top"><span>Execution mode</span><span className="metric-icon blue"><Bot size={17}/></span></div><strong className="metric-word">Rule-based</strong><small>No LLM or paid API required</small></article>
            <article className="metric-card"><div className="metric-top"><span>Recent runs</span><span className="metric-icon green"><Activity size={17}/></span></div><strong>{history.length.toString().padStart(2, "0")}</strong><small>In this session</small></article>
          </section>

          <section className="section-heading" id="run"><div><h2>Run an automation</h2><p>Tell the agent what you need. It will choose the right workflow.</p></div><span className="live-tag"><span className="status-dot"/> LIVE</span></section>
          <section className="agent-card">
            <div className="agent-card-head"><div className="agent-symbol"><Bot size={21}/></div><div><b>Business agent</b><small>LangGraph workflow · deterministic routing</small></div><span className="ready-label">READY</span></div>
            <form onSubmit={(e) => { e.preventDefault(); runAgent(); }}>
              <label htmlFor="agent-request">YOUR INSTRUCTION</label>
              <div className="prompt-box"><textarea id="agent-request" value={request} onChange={(e) => setRequest(e.target.value)} placeholder="e.g. Create task: follow up with the design team" rows={3} maxLength={1000}/><div className="prompt-footer"><span>{request.length}/1000</span><button type="submit" disabled={!request.trim() || busy || !online}>{busy ? <><LoaderCircle className="spin" size={16}/> Running</> : <><Play size={15} fill="currentColor"/> Run workflow</>}</button></div></div>
            </form>
            <div className="examples-label">TRY A QUICK ACTION</div>
            <div className="quick-actions">{examples.map(({label,prompt,icon:Icon}) => <button className="quick-action" key={label} onClick={() => {setRequest(prompt); runAgent(prompt);}} disabled={busy || !online}><Icon size={16}/><span>{label}</span><ArrowUpRight size={14}/></button>)}</div>
            {!online && <div className="inline-warning"><CircleAlert size={15}/> Start the backend API to enable workflow execution.</div>}
          </section>

          {error && <div className="error-banner"><CircleAlert size={17}/>{error}</div>}
          {result && <section className="result-card"><div className="result-head"><div><span className="eyebrow">LATEST EXECUTION</span><h3><CheckCircle2 size={18}/> {result.response}</h3></div><span className="intent-chip">{intentLabel(result.intent)}</span></div><pre>{JSON.stringify(result.result, null, 2)}</pre></section>}

          <section className="section-heading history-heading" id="history"><div><h2>Recent executions</h2><p>Your latest workflow runs in this session.</p></div><span className="history-count">{history.length} runs</span></section>
          <section className="history-card">{history.length === 0 ? <div className="empty-state"><div className="empty-icon"><Clock3 size={20}/></div><b>No executions yet</b><span>Your workflow activity will appear here.</span></div> : history.map((item) => <button className="history-row" key={item.id} onClick={() => setResult(item)}><span className="history-check"><CheckCircle2 size={17}/></span><span className="history-info"><b>{intentLabel(item.intent)}</b><small>{item.request}</small></span><span className="history-result">{item.response}</span><ArrowUpRight size={15}/></button>)}</section>
          <footer>FLOWPILOT <span>·</span> Built for practical business automation <span className="footer-right">Powered by Python + LangGraph</span></footer>
        </div>
      </main>
    </div>
  );
}