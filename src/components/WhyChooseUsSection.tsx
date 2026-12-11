import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/courseData';

function Feature3DIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  switch (iconKey) {
    case 'training':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <defs>
            <linearGradient id="g-train" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <path d="M24 6L42 15L24 24L6 15L24 6Z" fill="url(#g-train)" fillOpacity="0.3" stroke="#60A5FA" strokeWidth="2" />
          <path d="M12 20V32C12 35.5 17.4 39 24 39C30.6 39 36 35.5 36 32V20" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 16V29" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="31" r="2.2" fill="#F59E0B" />
        </svg>
      );
    case 'supplier':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <path d="M24 6L39 14.5V33.5L24 42L9 33.5V14.5L24 6Z" fill="#1D4ED8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="2" />
          <path d="M24 42V24M39 14.5L24 24L9 14.5" stroke="#60A5FA" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="4.5" fill="#22D3EE" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="2" />
          <path d="M22 24L23.6 25.6L26.5 22.5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pricing':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <rect x="8" y="10" width="32" height="28" rx="6" fill="#1E3A8A" fillOpacity="0.35" stroke="#60A5FA" strokeWidth="2" />
          <path d="M15 30L21 23L27 26L34 17" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34" cy="17" r="3" fill="#F59E0B" />
          <path d="M15 16H22" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'profit':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <rect x="9" y="26" width="7" height="14" rx="2" fill="#2563EB" fillOpacity="0.5" stroke="#60A5FA" strokeWidth="1.8" />
          <rect x="20.5" y="19" width="7" height="21" rx="2" fill="#0891B2" fillOpacity="0.55" stroke="#22D3EE" strokeWidth="1.8" />
          <rect x="32" y="11" width="7" height="29" rx="2" fill="#D97706" fillOpacity="0.45" stroke="#FBBF24" strokeWidth="1.8" />
          <path d="M10 17L22 11L35 7" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'customer':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="19" cy="17" r="6" fill="#1D4ED8" fillOpacity="0.4" stroke="#60A5FA" strokeWidth="2" />
          <path d="M8 36C8 30.5 12.9 26 19 26C25.1 26 30 30.5 30 36" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <rect x="27" y="12" width="14" height="11" rx="3.5" fill="#06B6D4" fillOpacity="0.28" stroke="#22D3EE" strokeWidth="1.8" />
          <path d="M31 17.5H37" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'fraud':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <path
            d="M24 6L39 11.5V22.5C39 32.2 32.5 39.2 24 42C15.5 39.2 9 32.2 9 22.5V11.5L24 6Z"
            fill="#1E3A8A"
            fillOpacity="0.42"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path d="M18.5 24L22.2 27.8L30 19.5" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <rect x="7" y="9" width="34" height="26" rx="5" fill="#1D4ED8" fillOpacity="0.3" stroke="#60A5FA" strokeWidth="2" />
          <path d="M16 39H32" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="22" r="6" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="2" />
          <path d="M34 15L39 10" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'website':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <rect x="6" y="9" width="36" height="24" rx="4" fill="#0F172A" stroke="#60A5FA" strokeWidth="2" />
          <path d="M6 16H42" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="11" y="20" width="12" height="8" rx="1.5" fill="#2563EB" fillOpacity="0.5" stroke="#60A5FA" strokeWidth="1.3" />
          <rect x="26" y="20" width="11" height="8" rx="1.5" fill="#06B6D4" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="1.3" />
          <path d="M18 39H30M24 33V39" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-gradient-to-b from-[#162957] via-[#112047] to-[#0d1838] py-20 lg:py-28 border-t border-blue-400/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-14">
          <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            Why Choose Tool Selling Master
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Eight Core Business Capabilities Built Into One Training
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every skill required to launch, verify, price, market, protect, and manage a digital
            tool-selling business is taught step by step.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="card-3d-surface group relative flex flex-col rounded-2xl p-6 overflow-hidden"
            >
              {/* Soft Top Specular Light Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-blue-500/12 blur-2xl transition-opacity duration-300 group-hover:bg-cyan-400/20"
              />

              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/35 bg-[#0f1d3d]/95 shadow-[inset_0_1px_0_rgba(147,197,253,0.25),0_0_20px_rgba(59,130,246,0.28)] group-hover:border-cyan-400/60 transition-colors">
                  <Feature3DIcon iconKey={item.iconKey} />
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-blue-300/80">
                  {item.number}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white leading-snug mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed flex-1">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
