"use client";

import { useState } from "react";

const INDUSTRIES = ["Technology", "Healthcare", "Finance", "E-commerce", "Manufacturing", "Education", "Media", "Real Estate", "Professional Services", "Non-profit"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-teal-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [customerCompany, setCustomerCompany] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");
  const [metricsImproved, setMetricsImproved] = useState("");
  const [testimonialQuote, setTestimonialQuote] = useState("");
  const [keyLearnings, setKeyLearnings] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!customerCompany.trim()) { setError("Please enter the customer company name."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerCompany, industry, challenge, solution, metricsImproved, testimonialQuote, keyLearnings }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📊</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Case Study Generator</h1>
            <p className="text-xs text-slate-400">Customer success stories · Marketing · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Showcase Customer Success 📊</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate polished case study templates in short, medium, and long form with SEO-optimized structure.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏢 Customer Company *</label>
              <input value={customerCompany} onChange={(e) => setCustomerCompany(e.target.value)}
                placeholder="e.g. TechCorp Inc."
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏭 Industry</label>
              <select value={industry} onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                {INDUSTRIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">😤 The Challenge</label>
            <textarea value={challenge} onChange={(e) => setChallenge(e.target.value)} rows={2}
              placeholder="e.g. Customer was losing 30% of trial users at onboarding..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" />
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">✅ The Solution</label>
            <textarea value={solution} onChange={(e) => setSolution(e.target.value)} rows={2}
              placeholder="e.g. Implemented guided onboarding flow with personalized milestones..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📈 Metrics Improved</label>
              <input value={metricsImproved} onChange={(e) => setMetricsImproved(e.target.value)}
                placeholder="e.g. 45% reduction in churn, 3x trial-to-paid"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">💬 Testimonial Quote</label>
              <input value={testimonialQuote} onChange={(e) => setTestimonialQuote(e.target.value)}
                placeholder="e.g. 'This changed everything for us' — CEO"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400" />
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">💡 Key Learnings</label>
            <input value={keyLearnings} onChange={(e) => setKeyLearnings(e.target.value)}
              placeholder="e.g. Onboarding speed is the #1 churn predictor..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400" />
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating case study templates...</> : <><span>📊</span> Generate Case Study Templates</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-teal-500/10 border-b border-teal-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <p className="text-teal-300 font-bold text-sm">Case Study Templates (Short / Medium / Long)</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Case Study Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
