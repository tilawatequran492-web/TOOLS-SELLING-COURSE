import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FREE_BONUSES, getWhatsAppUrl } from '../data/courseData';

function Bonus3DVisual({ id }: { id: string }) {
  if (id === 'capcut-ai-lab') {
    return (
      <svg viewBox="0 0 240 130" className="w-full h-32" fill="none">
        <defs>
          <linearGradient id="capcutGrad" x1="30" y1="15" x2="210" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect x="25" y="18" width="190" height="94" rx="14" fill="#050816" stroke="url(#capcutGrad)" strokeWidth="2" />
        <rect x="38" y="32" width="102" height="50" rx="8" fill="#0B1530" stroke="#3B82F6" strokeOpacity="0.5" />
        <polygon points="82,47 82,67 101,57" fill="#22D3EE" />
        <rect x="150" y="32" width="52" height="22" rx="5" fill="#1D4ED8" fillOpacity="0.45" stroke="#60A5FA" />
        <rect x="150" y="60" width="52" height="22" rx="5" fill="#0891B2" fillOpacity="0.35" stroke="#22D3EE" />
        <rect x="38" y="90" width="164" height="10" rx="5" fill="#101B36" />
        <rect x="38" y="90" width="112" height="10" rx="5" fill="url(#capcutGrad)" />
      </svg>
    );
  }

  if (id === 'muse-ai') {
    return (
      <svg viewBox="0 0 240 130" className="w-full h-32" fill="none">
        <defs>
          <linearGradient id="museGrad" x1="20" y1="10" x2="220" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((idx) => (
          <g key={idx} transform={`translate(${idx * 44 + 26}, ${idx % 2 === 0 ? 18 : 30})`}>
            <rect width="38" height="44" rx="7" fill="#0B1530" stroke="url(#museGrad)" strokeWidth="1.8" />
            <circle cx="19" cy="18" r="7" fill="#22D3EE" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="8" y="31" width="22" height="4" rx="2" fill="#60A5FA" />
          </g>
        ))}
        {[0, 1, 2, 3].map((idx) => (
          <g key={`b-${idx}`} transform={`translate(${idx * 44 + 42}, ${idx % 2 === 0 ? 68 : 76})`}>
            <rect width="38" height="40" rx="7" fill="#050816" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.6" />
            <circle cx="19" cy="16" r="6" fill="#F59E0B" fillOpacity="0.3" stroke="#FBBF24" strokeWidth="1.5" />
            <rect x="9" y="28" width="20" height="4" rx="2" fill="#FBBF24" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 130" className="w-full h-32" fill="none">
      <rect x="28" y="14" width="184" height="92" rx="10" fill="#050816" stroke="#F59E0B" strokeOpacity="0.75" strokeWidth="2" />
      <path d="M28 32H212" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="40" y="42" width="52" height="24" rx="4" fill="#1E3A8A" fillOpacity="0.5" stroke="#60A5FA" />
      <rect x="98" y="42" width="52" height="24" rx="4" fill="#0E7490" fillOpacity="0.45" stroke="#22D3EE" />
      <rect x="156" y="42" width="44" height="24" rx="4" fill="#B45309" fillOpacity="0.45" stroke="#FBBF24" />
      <rect x="40" y="73" width="160" height="22" rx="4" fill="#0B1530" stroke="#3B82F6" strokeOpacity="0.45" />
      <path d="M96 116H144" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function FreeBonusesSection() {
  return (
    <section
      id="free-bonuses"
      className="relative overflow-hidden bg-gradient-to-b from-[#0d1838] via-[#162957] to-[#112047] py-20 lg:py-28 border-t border-blue-400/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 h-80 w-[680px] rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-14">
          <div className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Included With Enrollment
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            3 SPECIAL FREE BONUSES
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every student enrolled in the Tool Selling Master Course receives these three essential
            production and business tools completely FREE.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {FREE_BONUSES.map((bonus) => {
            const isGold = bonus.accent === 'gold';
            return (
              <article
                key={bonus.id}
                className={`card-3d-surface relative flex flex-col rounded-2xl p-6 sm:p-7 overflow-hidden ${
                  isGold ? 'border-amber-400/50 shadow-[0_24px_55px_-14px_rgba(245,158,11,0.22)]' : ''
                }`}
              >
                {/* Prominent FREE Banner Header */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono-tabular text-xs font-bold tracking-wider text-cyan-300">
                    {bonus.number}
                  </span>
                  <span
                    className={`rounded-md px-3 py-1 text-xs font-extrabold tracking-widest uppercase shadow-md ${
                      isGold
                        ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-[#0f1d3d] shadow-amber-500/30'
                        : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-[#0f1d3d] shadow-cyan-500/30'
                    }`}
                  >
                    {bonus.badge}
                  </span>
                </div>

                {/* 3D Product Visual */}
                <div className="mb-6 rounded-xl border border-blue-500/20 bg-[#0f1d3d]/90 p-3">
                  <Bonus3DVisual id={bonus.id} />
                </div>

                <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">
                  {bonus.title}
                </h3>
                <p
                  className={`text-sm font-bold mt-1 ${
                    isGold ? 'text-amber-300' : 'text-cyan-300'
                  }`}
                >
                  {bonus.highlight}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-3 flex-1">
                  {bonus.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-blue-500/20 space-y-2">
                  {bonus.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isGold ? 'text-amber-400' : 'text-cyan-400'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={getWhatsAppUrl('Assalam-o-Alaikum, I want to enroll in Tool Selling Master Course and claim the 3 Special Free Bonuses.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-gold rounded-xl px-7 py-3.5 text-sm font-extrabold tracking-wide whitespace-nowrap"
          >
            <span>CLAIM YOUR COURSE & 3 FREE BONUSES</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
