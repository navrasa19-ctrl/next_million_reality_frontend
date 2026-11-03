'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/lib/data/projects';
import { DisclaimerNotice } from '../common/DisclaimerNotice';
import { Calculator } from 'lucide-react';

interface AppreciationCalculatorProps {
  initialProjectId?: string;
  className?: string;
}

export const AppreciationCalculator: React.FC<AppreciationCalculatorProps> = ({
  initialProjectId,
  className = ''
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialProjectId || '');
  const [amount, setAmount] = useState<number>(10000000); // 1 Cr
  const [years, setYears] = useState<number>(5);
  const [lowRate, setLowRate] = useState<number>(3.5);
  const [baseRate, setBaseRate] = useState<number>(6.5);
  const [highRate, setHighRate] = useState<number>(9.5);

  const handleProjectSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const projId = e.target.value;
    setSelectedProjectId(projId);
    if (projId) {
      const proj = PROJECTS.find((p) => p.id === projId);
      if (proj) {
        setLowRate(proj.scenarios.conservative);
        setBaseRate(proj.scenarios.base);
        setHighRate(proj.scenarios.optimistic);
      }
    }
  };

  const calculateValue = (rate: number) => {
    return amount * Math.pow(1 + rate / 100, years);
  };

  const formatCurrency = (val: number) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    }
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    }
    return `₹${Math.round(val).toLocaleString('en-IN')}`;
  };

  const lowFinal = calculateValue(lowRate);
  const baseFinal = calculateValue(baseRate);
  const highFinal = calculateValue(highRate);

  const lowGain = lowFinal - amount;
  const baseGain = baseFinal - amount;
  const highGain = highFinal - amount;

  return (
    <div className={`card-panel p-6 sm:p-8 rounded-lg ${className}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[var(--line)]">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--bright)] flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Tool</span>
          </span>
          <h3 className="font-serif text-2xl font-semibold text-[var(--ink)] mt-1">
            Gurgaon Appreciation Scenario Calculator
          </h3>
          <p className="text-xs text-[var(--muted)] mt-1">
            Model conservative, base, and optimistic growth scenarios over your projected holding period.
          </p>
        </div>

        {/* Project Prefill Picker */}
        <div className="w-full sm:w-auto">
          <label htmlFor="calcProjectSelect" className="block text-[11px] font-semibold text-[var(--ink)] mb-1">
            Prefill from a Project:
          </label>
          <select
            id="calcProjectSelect"
            value={selectedProjectId}
            onChange={handleProjectSelect}
            className="w-full sm:w-64 p-2 rounded text-xs border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
          >
            <option value="">-- Manual Rates --</option>
            {PROJECTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.scenarios.conservative}%–{p.scenarios.optimistic}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 my-6">
        {/* Amount */}
        <div className="lg:col-span-2">
          <label htmlFor="calcAmountInput" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Investment Amount (₹)
          </label>
          <input
            id="calcAmountInput"
            type="number"
            min={500000}
            step={500000}
            value={amount}
            onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
            className="w-full p-2.5 rounded text-sm border border-[var(--line)] bg-[var(--bg)] text-[var(--bright)] font-mono font-bold focus:outline-none focus:border-[var(--bright)]"
          />
          <span className="text-[10px] text-[var(--muted)] mt-1 block">
            Represented: {formatCurrency(amount)}
          </span>
        </div>

        {/* Years */}
        <div>
          <label htmlFor="calcYearsSelect" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Holding Horizon
          </label>
          <select
            id="calcYearsSelect"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full p-2.5 rounded text-sm border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--bright)]"
          >
            <option value={3}>3 Years</option>
            <option value={5}>5 Years (Recommended)</option>
            <option value={7}>7 Years</option>
            <option value={10}>10 Years</option>
          </select>
        </div>

        {/* Low Rate */}
        <div>
          <label htmlFor="calcLowRateInput" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Conservative (%/yr)
          </label>
          <input
            id="calcLowRateInput"
            type="number"
            step={0.5}
            min={0}
            max={30}
            value={lowRate}
            onChange={(e) => setLowRate(Number(e.target.value))}
            className="w-full p-2.5 rounded text-sm border border-[var(--line)] bg-[var(--bg)] text-amber-400 font-mono font-bold focus:outline-none focus:border-[var(--bright)]"
          />
        </div>

        {/* High Rate */}
        <div>
          <label htmlFor="calcHighRateInput" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Optimistic (%/yr)
          </label>
          <input
            id="calcHighRateInput"
            type="number"
            step={0.5}
            min={0}
            max={30}
            value={highRate}
            onChange={(e) => setHighRate(Number(e.target.value))}
            className="w-full p-2.5 rounded text-sm border border-[var(--line)] bg-[var(--bg)] text-emerald-400 font-mono font-bold focus:outline-none focus:border-[var(--bright)]"
          />
        </div>
      </div>

      {/* Base Rate Slider */}
      <div className="mb-8 p-4 rounded border border-[var(--line)] bg-[var(--soft)]/50">
        <div className="flex justify-between items-center mb-2 text-xs">
          <span className="font-semibold text-[var(--ink)]">
            Base Annual Growth Assumption: <strong className="text-[var(--bright)] font-mono">{baseRate}%</strong>
          </span>
          <span className="text-[11px] text-[var(--muted)]">Adjustable slider</span>
        </div>
        <input
          type="range"
          min={lowRate}
          max={highRate}
          step={0.1}
          value={baseRate}
          onChange={(e) => setBaseRate(Number(e.target.value))}
          className="w-full accent-[#d9a94f] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[var(--muted)] font-mono mt-1">
          <span>Min: {lowRate}%</span>
          <span>Max: {highRate}%</span>
        </div>
      </div>

      {/* Results Projection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Conservative */}
        <div className="p-5 rounded border border-[var(--line)] bg-[var(--soft)] space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--muted)] uppercase tracking-wider font-semibold">Conservative</span>
            <span className="font-mono text-amber-400 font-bold">{lowRate}%/yr</span>
          </div>
          <div className="font-serif text-2xl font-bold text-amber-300">
            {formatCurrency(lowFinal)}
          </div>
          <div className="text-xs text-[var(--muted)] pt-1 border-t border-[var(--line)] flex justify-between">
            <span>Projected Capital Gain:</span>
            <strong className="text-amber-400 font-mono">+{formatCurrency(lowGain)}</strong>
          </div>
        </div>

        {/* Base Case (Featured) */}
        <div className="p-5 rounded border-2 border-[var(--bright)] bg-[var(--bright)]/10 space-y-2 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[var(--bright)] text-black text-[9px] font-bold px-2 py-0.5 rounded-bl uppercase tracking-wider">
            Base Scenario
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--bright)] uppercase tracking-wider font-bold">Base Case</span>
            <span className="font-mono text-[var(--bright)] font-bold">{baseRate}%/yr</span>
          </div>
          <div className="font-serif text-3xl font-bold text-[var(--bright)]">
            {formatCurrency(baseFinal)}
          </div>
          <div className="text-xs text-[var(--ink)] pt-1 border-t border-[var(--bright)]/30 flex justify-between">
            <span>Projected Capital Gain:</span>
            <strong className="text-[var(--bright)] font-mono text-sm">+{formatCurrency(baseGain)}</strong>
          </div>
        </div>

        {/* Optimistic */}
        <div className="p-5 rounded border border-[var(--line)] bg-[var(--soft)] space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--muted)] uppercase tracking-wider font-semibold">Optimistic</span>
            <span className="font-mono text-emerald-400 font-bold">{highRate}%/yr</span>
          </div>
          <div className="font-serif text-2xl font-bold text-emerald-300">
            {formatCurrency(highFinal)}
          </div>
          <div className="text-xs text-[var(--muted)] pt-1 border-t border-[var(--line)] flex justify-between">
            <span>Projected Capital Gain:</span>
            <strong className="text-emerald-400 font-mono">+{formatCurrency(highGain)}</strong>
          </div>
        </div>
      </div>

      {/* Visual Bar Comparison */}
      <div className="space-y-2 mb-6">
        <span className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-wider">
          Relative Horizon Value Comparison
        </span>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-24 text-[var(--muted)] text-[11px]">Conservative</span>
            <div className="flex-1 bg-[var(--soft)] h-3 rounded-full overflow-hidden">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${(lowFinal / highFinal) * 100}%` }}
              />
            </div>
            <span className="font-mono w-20 text-right text-xs font-semibold">{formatCurrency(lowFinal)}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-24 text-[var(--bright)] text-[11px] font-semibold">Base Case</span>
            <div className="flex-1 bg-[var(--soft)] h-3 rounded-full overflow-hidden">
              <div
                className="bg-[var(--bright)] h-full rounded-full transition-all duration-500"
                style={{ width: `${(baseFinal / highFinal) * 100}%` }}
              />
            </div>
            <span className="font-mono w-20 text-right text-xs font-bold text-[var(--bright)]">{formatCurrency(baseFinal)}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-24 text-emerald-400 text-[11px]">Optimistic</span>
            <div className="flex-1 bg-[var(--soft)] h-3 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: '100%' }}
              />
            </div>
            <span className="font-mono w-20 text-right text-xs font-semibold">{formatCurrency(highFinal)}</span>
          </div>
        </div>
      </div>

      <DisclaimerNotice />
    </div>
  );
};
