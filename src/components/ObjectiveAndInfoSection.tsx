import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { COURSE_INFO_CARDS, IMAGES } from '../data/courseData';

const OBJECTIVE_PILLARS = [
  'Digital Tools & Product Knowledge',
  'Genuine Supplier Verification',
  'Reseller Pricing & Margins',
  'Profit & Loss Management',
  'Customer Handling & Retention',
  'Facebook Advertising & Orders',
  'Safe Payments & Fraud Defense',
  'Management Website Operations',
];

export function ObjectiveAndInfoSection() {
  const [studioError, setStudioError] = useState(false);

  return (
    <>
      {/* 11. COURSE OBJECTIVE SECTION */}
      <section
        id="course-objective"
        className="relative overflow-hidden bg-gradient-to-b from-[#0f1d3d] via-[#152857] to-[#112047] py-20 lg:py-28 border-t border-blue-400/25"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 h-96 w-[760px] rounded-full bg-blue-500/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Featured Visual Placed Directly Above the Objective Heading */}
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0d1838] shadow-[0_26px_70px_-15px_rgba(37,99,235,0.48)]">
              {!studioError ? (
                <img
                  src={IMAGES.entrepreneurStudio}
                  alt="Course instructor working at a futuristic digital workstation with laptop, monitors, and holographic sales analytics"
                  referrerPolicy="no-referrer"
                  onError={() => setStudioError(true)}
                  className="w-full aspect-[16/9] object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center p-8 text-center">
                  <span className="font-display text-lg font-semibold text-white">
                    From Beginner to Professional Tool Seller
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1838]/65 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Heading & Pillars Directly Below the Image */}
          <div className="mx-auto max-w-4xl text-center space-y-5">
            <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Core Training Objective
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white [text-wrap:balance]">
              FROM BEGINNER TO PROFESSIONAL TOOL SELLER
            </h2>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto">
              Our objective is straightforward: equip every student to understand digital tools,
              locate trustworthy suppliers, build profitable reseller pricing, manage finances
              with discipline, nurture long-term customer relationships, run effective
              advertising, process orders and payments safely, and grow a structured business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            {OBJECTIVE_PILLARS.map((pillar) => (
              <div
                key={pillar}
                className="card-3d-surface flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-100"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. COURSE INFORMATION SECTION */}
      <section
        id="course-information"
        className="relative overflow-hidden bg-[#112047] py-20 lg:py-24 border-t border-blue-400/25"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-12">
            <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Program Specifications
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Course Information Overview
            </h2>
            <p className="text-base text-slate-200 leading-relaxed">
              Verified details of the Tool Selling Master Course structure and included resources.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {COURSE_INFO_CARDS.map((card) => (
              <div
                key={card.label}
                className={`card-3d-surface rounded-2xl p-6 flex flex-col justify-between ${
                  card.accent ? 'border-amber-400/55' : ''
                }`}
              >
                <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  {card.label}
                </div>
                <div
                  className={`font-display text-xl sm:text-2xl font-bold mt-2 ${
                    card.accent ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  {card.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
