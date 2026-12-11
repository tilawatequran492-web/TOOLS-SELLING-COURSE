import { BarChart3, Calculator, RotateCcw, Users } from 'lucide-react';
import { useState } from 'react';
import { WEEKLY_REPORT_ITEMS } from '../data/courseData';

export function WeeklyReportSection() {
  // Interactive template preview calculator (does NOT claim fabricated student stats)
  const [investment, setInvestment] = useState<string>('');
  const [salesCount, setSalesCount] = useState<string>('');
  const [revenue, setRevenue] = useState<string>('');
  const [expenses, setExpenses] = useState<string>('');
  const [adSpend, setAdSpend] = useState<string>('');
  const [customers, setCustomers] = useState<string>('');

  const revNum = parseFloat(revenue) || 0;
  const expNum = parseFloat(expenses) || 0;
  const adNum = parseFloat(adSpend) || 0;
  const netResult = revNum - (expNum + adNum);
  const hasInputs =
    investment !== '' ||
    salesCount !== '' ||
    revenue !== '' ||
    expenses !== '' ||
    adSpend !== '' ||
    customers !== '';

  const resetCalculator = () => {
    setInvestment('');
    setSalesCount('');
    setRevenue('');
    setExpenses('');
    setAdSpend('');
    setCustomers('');
  };

  return (
    <section
      id="weekly-reports"
      className="relative overflow-hidden bg-[#0f1d3d] py-20 lg:py-28 border-t border-blue-500/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-600/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            Weekly Online Accountability Meetings
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            WEEKLY STUDENT PERFORMANCE REPORT
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every student must attend one online meeting each week and present their business
            performance report across ten structured financial and operational metrics.
          </p>
        </div>

        {/* Interactive Analytics Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-12">
          {/* Left: 10 Report Items Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WEEKLY_REPORT_ITEMS.map((item) => (
              <div
                key={item.index}
                className="card-3d-surface rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
              >
                <span className="font-mono-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-[#0f1d3d] text-xs font-bold text-cyan-300">
                  {String(item.index).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-blue-300">{item.unitHint}</div>
                  <h3 className="font-display text-base font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Interactive Weekly Report Calculator & Visual Chart Framework */}
          <div className="lg:col-span-4 rounded-2xl border border-blue-500/30 bg-[#162957] p-5 sm:p-6 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.35)] space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-blue-500/20">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-cyan-400" />
                <h3 className="font-display text-base font-bold text-white">
                  Report Formula Preview
                </h3>
              </div>
              {hasInputs && (
                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Test how weekly figures flow into your Profit & Loss presentation (enter any test
              numbers below):
            </p>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Total Investment</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Total Sales</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={salesCount}
                  onChange={(e) => setSalesCount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Total Revenue</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Total Expenses</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={expenses}
                  onChange={(e) => setExpenses(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Ad Expenses</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="text-slate-300 font-medium">Customers</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={customers}
                  onChange={(e) => setCustomers(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-blue-500/25 bg-[#0f1d3d] px-3 py-2 text-xs font-mono-tabular text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </label>
            </div>

            {/* Computed Profit / Loss Output */}
            <div className="rounded-xl border border-blue-500/25 bg-[#0f1d3d] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Calculated Total Profit</span>
                <span className="font-mono-tabular font-bold text-emerald-400">
                  {hasInputs ? (netResult >= 0 ? `Rs. ${netResult.toLocaleString()}` : 'Rs. 0') : '—'}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Calculated Total Loss</span>
                <span className="font-mono-tabular font-bold text-amber-300">
                  {hasInputs ? (netResult < 0 ? `Rs. ${Math.abs(netResult).toLocaleString()}` : 'Rs. 0') : '—'}
                </span>
              </div>

              {/* Clean Structural SVG Bar Ratio Visualization */}
              <div className="pt-2 border-t border-blue-500/15">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-1">
                    <BarChart3 className="h-3.5 w-3.5 text-cyan-400" />
                    Weekly Meeting Review Structure
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                    1 Meeting / Week
                  </span>
                </div>
                <svg viewBox="0 0 260 44" className="w-full h-11" fill="none">
                  <rect x="0" y="6" width="260" height="8" rx="4" fill="#101B36" />
                  <rect
                    x="0"
                    y="6"
                    width={hasInputs && revNum > 0 ? Math.min(260, Math.max(24, (revNum / (revNum + expNum + adNum + 1)) * 260)) : 140}
                    height="8"
                    rx="4"
                    fill="#3B82F6"
                  />
                  <rect x="0" y="24" width="260" height="8" rx="4" fill="#101B36" />
                  <rect
                    x="0"
                    y="24"
                    width={hasInputs && (expNum + adNum) > 0 ? Math.min(260, Math.max(18, ((expNum + adNum) / (revNum + expNum + adNum + 1)) * 260)) : 80}
                    height="8"
                    rx="4"
                    fill="#22D3EE"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
