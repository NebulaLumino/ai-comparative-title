"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are a book marketing specialist. Generate "If you liked X, you'll love Y" comparative title options for query letters, back cover copy, and marketing materials. Create comparisons across different reader appeal factors (voice, pacing, world-building, emotional resonance, premise). Provide versions suitable for query letters, social media, and book description.`;

export default function ComparativeTitlePage() {
  const [premise, setPremise] = useState("");
  const [comparables, setComparables] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!premise) {
      setError("Please describe your book's premise.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Book Premise: ${premise}\nExisting Comparables (optional): ${comparables}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(165, 70%, 45%)" }}
          >
            Comparative Title Generator
          </h1>
          <p className="text-gray-400">
            Generate "If you liked X, you'll love Y" comparisons for query letters, back cover copy, and marketing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Book Premise
            </label>
            <textarea
              value={premise}
              onChange={(e) => setPremise(e.target.value)}
              placeholder="Describe your book's premise, tone, target audience, and what makes it unique..."
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition-colors resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Existing Comparables (optional)
            </label>
            <textarea
              value={comparables}
              onChange={(e) => setComparables(e.target.value)}
              placeholder="Books you've already compared it to, or books with a similar feel that you want to avoid or include..."
              rows={2}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition-colors resize-none"
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: "hsl(165, 70%, 45%)" }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(165, 70%, 45%)" }}
          >
            {loading ? "Generating Comparisons..." : "Generate Comparative Titles"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
