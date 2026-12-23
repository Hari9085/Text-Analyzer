import { useState } from 'react';

const API_URL = 'http://127.0.0.1:8000/analyze';

export default function App() {
  const [text, setText] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setStats(null);

    if (!text.trim()) {
      setError('Please enter some text before analyzing.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to analyze text.');
      }

      setStats(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Could not connect to the backend API. Make sure FastAPI is running on port 8000.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setStats(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Mini Text Analyzer
          </h1>
          <p className="mt-2 text-slate-600">
            Paste or type your text below to compute character, word, sentence, and paragraph counts.
          </p>
        </header>

        <main className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label
                htmlFor="text-input"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Your Text
              </label>
              <textarea
                id="text-input"
                rows={7}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter or paste your text here..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition resize-y"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  'Analyze Text'
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={loading || (!text && !stats && !error)}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Clear
              </button>
            </div>
          </form>

          {stats && (
            <section className="mt-8 pt-8 border-t border-slate-200">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Analysis Results
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <StatCard label="Characters" value={stats.characters} />
                <StatCard label="Words" value={stats.words} />
                <StatCard label="Sentences" value={stats.sentences} />
                <StatCard label="Paragraphs" value={stats.paragraphs} />
                <StatCard label="Spaces" value={stats.space} />
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
      <p className="text-2xl sm:text-3xl font-bold text-indigo-600 tabular-nums">
        {value.toLocaleString()}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-600">
        {label}
      </p>
    </div>
  );
}