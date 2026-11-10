'use client';

import React, { useState, useEffect } from 'react';
import { FOUNDER_QA } from '@/lib/data/founder-qa';
import { FounderQA } from '@/types';
import { getFounderQA } from '@/lib/api/services';
import { 
  MessageSquare, 
  Search, 
  Send, 
  ThumbsUp, 
  CheckCircle2
} from 'lucide-react';

export default function AskTheFounderPage() {
  const [qaList, setQaList] = useState<FounderQA[]>(FOUNDER_QA);
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  useEffect(() => {
    let active = true;
    getFounderQA().then((items) => {
      if (active && items.length > 0) {
        setQaList(items);
      }
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Submit form state
  const [askerName, setAskerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState<FounderQA['topic']>('Due Diligence');
  const [questionText, setQuestionText] = useState('');
  const [consentPublish, setConsentPublish] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const topics = ['All', 'Due Diligence', 'Pricing & Valuation', 'RERA & Litigation', 'Exit Strategies', 'Market Trends'];

  const filteredQA = qaList.filter((item) => {
    const matchesSearch = 
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()) ||
      item.askerName.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || item.topic === selectedTopic;
    return matchesSearch && matchesTopic;
  });

  const handleUpvote = (id: string) => {
    setQaList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, upvotes: item.upvotes + 1 } : item))
    );
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center justify-center gap-1.5">
          <MessageSquare className="w-4 h-4" />
          <span>Direct Founder Access</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--ink)]">
          Ask the Founder
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Transparent, unvarnished guidance on Gurgaon real estate. No developer sponsorships, no commission incentives—just straight answers backed by evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Q&A Browsing Repository */}
        <div className="lg:col-span-8 space-y-6">
          {/* Search & Topic Tabs */}
          <div className="card-panel p-4 rounded-lg space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search answers by topic, builder, legal term..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] text-xs focus:outline-none focus:border-[var(--bright)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {topics.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTopic(t)}
                  className={`px-3 py-1 rounded text-xs transition-all ${
                    selectedTopic === t
                      ? 'bg-[var(--bright)] text-black font-semibold'
                      : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--bright)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* QA Accordion / List */}
          <div className="space-y-4">
            {filteredQA.map((item) => (
              <div
                key={item.id}
                className="card-panel p-6 sm:p-7 rounded-lg space-y-4 border border-[var(--line)] shadow-sm"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--bright)]">
                      Topic: {item.topic}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[var(--ink)] mt-1">
                      “{item.question}”
                    </h3>
                    <span className="text-[11px] text-[var(--muted)] mt-0.5 block">
                      Asked by {item.askerName}
                    </span>
                  </div>

                  <button
                    onClick={() => handleUpvote(item.id)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--soft)] hover:border-[var(--bright)] text-xs text-[var(--muted)] hover:text-[var(--bright)] transition-colors"
                    title="Mark answer as helpful"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span className="font-mono text-xs">{item.upvotes}</span>
                  </button>
                </div>

                <div className="p-4 rounded border-l-2 border-[var(--bright)] bg-[var(--soft)]/50 text-xs text-[var(--ink)] leading-relaxed space-y-2">
                  <span className="font-serif italic font-bold text-[var(--bright)] block text-[11px]">
                    Founder Answer (Verified {item.answeredDate}):
                  </span>
                  <p className="text-[var(--muted)] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}

            {filteredQA.length === 0 && (
              <div className="card-panel p-8 rounded-lg text-center text-xs text-[var(--muted)]">
                No matching answers found. Submit your question using the form on the right!
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Submit Question Form */}
        <div className="lg:col-span-4 card-panel p-6 sm:p-8 rounded-lg border border-[var(--line)] shadow-xl space-y-5">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)]">
              Direct Submission
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)] mt-1">
              Ask Your Question
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
              Facing a dilemma with a Gurgaon builder contract, RERA delay, or price discrepancy? Ask directly.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleQuestionSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Your Name (Optional / Anonymous)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Homebuyer in Sector 65"
                  value={askerName}
                  onChange={(e) => setAskerName(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Email or WhatsApp (For notification when answered)
                </label>
                <input
                  type="text"
                  required
                  placeholder="+91... or email@example.com"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Topic Category
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as FounderQA['topic'])}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                >
                  <option>Due Diligence</option>
                  <option>Pricing & Valuation</option>
                  <option>RERA & Litigation</option>
                  <option>Exit Strategies</option>
                  <option>Market Trends</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[var(--ink)] mb-1">
                  Your Question
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Ask your specific query with project or sector details..."
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  className="w-full p-2.5 rounded border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
                />
              </div>

              <div>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[var(--muted)] leading-relaxed select-none">
                  <input
                    type="checkbox"
                    checked={consentPublish}
                    onChange={(e) => setConsentPublish(e.target.checked)}
                    className="mt-0.5 rounded border-[var(--line)] accent-[#d9a94f]"
                  />
                  <span>
                    I consent to this question and answer being published anonymously to help other buyers.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="gold-btn w-full py-3 rounded text-xs font-semibold flex items-center justify-center gap-2 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit to Founder Queue</span>
              </button>
            </form>
          ) : (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <strong className="font-serif text-lg text-[var(--ink)] block">
                Question Submitted to Queue
              </strong>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Thank you. The founder reviews and responds to queries weekly. You will receive an alert at <strong>{contactInfo}</strong> when the answer is ready.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-[var(--bright)] underline pt-2 block mx-auto"
              >
                Ask another question
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
