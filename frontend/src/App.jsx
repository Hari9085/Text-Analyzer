import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const SAMPLE_TEXT = `Mini Text Analyzer is a full-stack web application built with React, Vite, Tailwind CSS, and FastAPI.

It computes character, word, sentence, paragraph, and space counts through a containerized backend API. Both services are orchestrated using Docker Compose with environment-based configuration.`;

export default function App() {
  const [text, setText] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter or paste some text to analyze.");
      setResults(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to analyze text.");
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to the backend API. Make sure FastAPI is running on port 8000."
      );
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSampleText = () => {
    setText(SAMPLE_TEXT);
    setResults(null);
    setError("");
    setCopied(false);
  };

  const handleClear = () => {
    setText("");
    setResults(null);
    setError("");
    setCopied(false);
  };

  

  const stats = [
    { label: "Characters", value: results ? results.characters : "—" },
    { label: "Words", value: results ? results.words : "—" },
    { label: "Sentences", value: results ? results.sentences : "—" },
    { label: "Paragraphs", value: results ? results.paragraphs : "—" },
    {
      label: "Spaces",
      value: results ? results.space : "—",
      fullWidth: true,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 px-6 py-6 text-slate-900 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
      <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Header */}
        <header className="flex w-full items-center border-b border-slate-200 px-6 py-5 sm:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Mini Text <span className="text-indigo-600">Analyzer</span>
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Paste or type text to compute character, word, sentence,
              paragraph, and space counts.
            </p>
          </div>
        </header>

        {/* 2-Column Grid */}
        <main className="grid w-full flex-1 grid-cols-1 lg:grid-cols-12">
          {/* Left: Text Input */}
          <section className="flex flex-col border-b border-slate-200 p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="mb-3 flex items-center justify-between">
              <label
                htmlFor="text-input"
                className="text-xs font-bold uppercase tracking-widest opacity-80"
              >
                Your Text
              </label>
              
            </div>

            <textarea
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste or type your text here..."
              className="min-h-[300px] w-full flex-1 resize-none rounded-lg border border-slate-300 bg-slate-50 p-4 text-base leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500"
            />

            {error && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? "Analyzing..." : "Analyze Text"}
              </button>

              <button
                onClick={handleSampleText}
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100"
              >
                Sample Text
              </button>

              <button
                onClick={handleClear}
                className="rounded-lg border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Clear
              </button>
            </div>
          </section>

          {/* Right: Results Grid */}
          <section className="flex flex-col p-6 sm:p-8 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-widest opacity-80">
                Analysis Results
              </h2>
              
            </div>

            <div className="grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center justify-center bg-white p-6 text-center transition hover:bg-slate-50 ${
                    item.fullWidth ? "col-span-2" : ""
                  }`}
                >
                  <span
                    className={`font-mono text-3xl font-bold sm:text-4xl ${
                      results ? "text-indigo-600" : "text-slate-300"
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}