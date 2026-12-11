import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Database,
  DollarSign,
  Laptop,
  Shield,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { MANAGEMENT_FEATURES, getWhatsAppUrl } from '../data/courseData';

type MockTab = 'overview' | 'records' | 'warranty' | 'finance';

export function ManagementWebsiteSection() {
  const [activeTab, setActiveTab] = useState<MockTab>('overview');
  const [featureFilter, setFeatureFilter] = useState<'All' | 'Sales' | 'Records' | 'Finance'>('All');

  const filteredFeatures =
    featureFilter === 'All'
      ? MANAGEMENT_FEATURES
      : MANAGEMENT_FEATURES.filter((f) => f.category === featureFilter);

  return (
    <section
      id="management-website"
      className="relative overflow-hidden bg-gradient-to-b from-[#112047] via-[#0d1838] to-[#162957] py-20 lg:py-28 border-t border-blue-500/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            Included Business Portal
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            YOUR BUSINESS. YOUR RECORDS. ONE MANAGEMENT WEBSITE.
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Manage your complete digital tool-selling business through a dedicated management
            website.
          </p>
        </div>

        {/* Realistic 3D Laptop Workstation Mockup */}
        <div className="mx-auto max-w-5xl mb-14">
          <div className="relative rounded-t-3xl border-2 border-blue-400/35 bg-[#112047] p-3 sm:p-5 shadow-[0_32px_80px_-20px_rgba(37,99,235,0.45)]">
            {/* Laptop Top Bezel */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-blue-500/20 px-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Laptop className="h-4 w-4 text-cyan-400" />
                <span className="font-semibold text-white">
                  Tool Selling Business Management Website
                </span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-cyan-300">Interactive Interface Preview</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'records', label: 'Records' },
                    { id: 'warranty', label: 'Warranty' },
                    { id: 'finance', label: 'Profit & Loss' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#1c3369] text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inside Screen: Live Interactive Dashboard Simulation */}
            <div className="rounded-xl border border-blue-500/25 bg-[#0d1838] p-4 sm:p-6 space-y-5">
              {/* Top Metric Modules Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-blue-500/20 bg-[#162957]/85 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Total Sales</span>
                    <ShoppingBag className="h-4 w-4 text-blue-400" />
                  </div>
                  <div className="font-mono-tabular text-lg font-bold text-white mt-1.5">
                    Orders Logged
                  </div>
                  <div className="text-[11px] text-cyan-300 mt-0.5">Cumulative Sales Ledger</div>
                </div>

                <div className="rounded-xl border border-blue-500/20 bg-[#162957]/85 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Today&apos;s Sales</span>
                    <Calendar className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div className="font-mono-tabular text-lg font-bold text-white mt-1.5">
                    Daily Activity
                  </div>
                  <div className="text-[11px] text-cyan-300 mt-0.5">Real-Time Daily Count</div>
                </div>

                <div className="rounded-xl border border-blue-500/20 bg-[#162957]/85 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Revenue</span>
                    <DollarSign className="h-4 w-4 text-amber-400" />
                  </div>
                  <div className="font-mono-tabular text-lg font-bold text-white mt-1.5">
                    Gross Turnover
                  </div>
                  <div className="text-[11px] text-amber-300 mt-0.5">All Verified Payments</div>
                </div>

                <div className="rounded-xl border border-blue-500/20 bg-[#162957]/85 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Profit and Loss</span>
                    <Database className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="font-mono-tabular text-lg font-bold text-white mt-1.5">
                    Net Balance
                  </div>
                  <div className="text-[11px] text-emerald-300 mt-0.5">Revenue Minus Cost</div>
                </div>
              </div>

              {/* Dynamic Tab Content Inside Laptop Screen */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                      <Users className="h-4 w-4" />
                      <span>Customer & Product Records</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Every buyer profile links directly to their purchased digital tool, supplier
                      source, and contact details for instant lookup.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                      <Shield className="h-4 w-4" />
                      <span>Warranty vs Non-Warranty Sales</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Separate warranty-covered subscriptions from non-warranty sales cleanly so
                      support boundaries stay 100% transparent.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <Calendar className="h-4 w-4" />
                      <span>Sale Dates & Expiry Dates</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Track exact activation Sale Dates alongside upcoming Expiry Dates for timely
                      renewals and zero missed follow-ups.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'records' && (
                <div className="overflow-x-auto rounded-xl border border-blue-500/20 bg-[#112047]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-blue-500/20 text-cyan-300">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Record Field</th>
                        <th className="px-4 py-3 font-semibold">Tracked Details</th>
                        <th className="px-4 py-3 font-semibold">Business Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-500/10 text-slate-300">
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-white">Customer Records</td>
                        <td className="px-4 py-2.5">Client Name · WhatsApp · Order History</td>
                        <td className="px-4 py-2.5">Fast support & repeat renewals</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-white">Product Records</td>
                        <td className="px-4 py-2.5">Tool Name · Plan Tier · Wholesale Cost</td>
                        <td className="px-4 py-2.5">Accurate margin & catalog tracking</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-white">Sale & Expiry Dates</td>
                        <td className="px-4 py-2.5">Activation Timestamp · End Date</td>
                        <td className="px-4 py-2.5">Renewal alerts & warranty verification</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'warranty' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-cyan-400/30 bg-[#112047] p-4">
                    <div className="text-xs font-bold text-cyan-300 uppercase mb-1">
                      Warranty Records Module
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Logs every warranty-backed tool with exact Sale Date, Expiry Date, and
                      supplier replacement eligibility—eliminating disputes during support checks.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-400/30 bg-[#112047] p-4">
                    <div className="text-xs font-bold text-blue-300 uppercase mb-1">
                      Non-Warranty Sales Module
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Categorizes economy non-warranty orders separately in your sales log while
                      still tracking Revenue, Cost, and Net Profit accurately.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'finance' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4">
                    <div className="text-xs font-semibold text-blue-300">Total & Today&apos;s Sales</div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Daily and cumulative sales counters keep your momentum visible every day.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4">
                    <div className="text-xs font-semibold text-amber-300">Revenue Ledger</div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Summarizes total customer inflows across all active and completed tool plans.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/20 bg-[#112047] p-4">
                    <div className="text-xs font-semibold text-emerald-300">Profit and Loss</div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Automatically reconciles wholesale costs and expenses against sales revenue.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Realistic Laptop Hinge & Base Shadow */}
          <div className="mx-auto h-4 w-[94%] rounded-b-2xl bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 border-x border-b border-blue-400/25 shadow-[0_20px_50px_rgba(37,99,235,0.3)]" />
          <div className="mx-auto h-1.5 w-32 rounded-b-lg bg-slate-600/80" />
        </div>

        {/* Filter Controls for Management Website Feature Grid */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="font-display text-xl font-bold text-white">
            Complete Management Website Modules (10 Core Systems)
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Sales', 'Records', 'Finance'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFeatureFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  featureFilter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#162957] text-slate-300 hover:text-white border border-blue-500/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Complete Management Feature Descriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {filteredFeatures.map((feat) => (
            <div key={feat.id} className="card-3d-surface rounded-xl p-4 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="text-[11px] font-medium text-blue-300">{feat.category}</span>
              </div>
              <h4 className="font-display text-sm font-bold text-white mb-1">{feat.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>

        {/* Glowing Special Offer Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-amber-400/45 bg-gradient-to-r from-[#0b1530] via-[#101b36] to-[#0b1530] p-6 sm:p-8 shadow-[0_0_45px_rgba(245,158,11,0.18)]">
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                Special Enrolled Student Offer
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
                Normally Developed Separately for ~Rs. 2,000 — Included Completely{' '}
                <span className="text-amber-300">FREE</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                This management website is normally developed separately for approximately Rs. 2,000.
                Students purchasing the Tool Selling Master Course receive it completely FREE.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={getWhatsAppUrl('Assalam-o-Alaikum, I want to enroll in Tool Selling Master Course and get the Free Management Website.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-gold rounded-xl px-6 py-3.5 text-sm font-extrabold tracking-wide whitespace-nowrap"
              >
                <span>GET WEBSITE FREE WITH COURSE</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
