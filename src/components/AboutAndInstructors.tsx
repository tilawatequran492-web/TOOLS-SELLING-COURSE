import { CheckCircle2, Cpu, ShieldCheck, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { IMAGES, INSTRUCTORS } from '../data/courseData';

export function AboutAndInstructors() {
  const [ecosystemError, setEcosystemError] = useState(false);

  return (
    <>
      {/* 5. PROFESSIONAL ABOUT SECTION */}
      <section
        id="about"
        className="relative overflow-hidden bg-gradient-to-b from-[#0d1838] via-[#112047] to-[#162957] py-20 lg:py-28 border-t border-blue-400/25"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-600/12 blur-3xl"
        />

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Heading & Detailed Introduction */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                About Tool Selling Master
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                A Complete System to Start, Operate & Grow Your Digital Tool Business
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                Tool Selling Master is a structured 20-day professional training academy designed to
                take students from foundational understanding to running a real, organized digital
                tool-selling enterprise.
              </p>

              <p className="text-base text-slate-300 leading-relaxed">
                Rather than vague theory alone, every week combines structured business classes with
                live practical training—covering genuine supplier verification, reseller pricing
                models, profit and loss bookkeeping, customer handling, fraud defense, Facebook
                advertising, and operating a dedicated Management Website.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="card-3d-surface rounded-xl p-4">
                  <Cpu className="h-5 w-5 text-cyan-400 mb-2" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Theory + Live Practice
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Every concept is applied directly in live practical exercises.
                  </p>
                </div>

                <div className="card-3d-surface rounded-xl p-4">
                  <ShieldCheck className="h-5 w-5 text-blue-400 mb-2" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Verified Operations
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Protect margins with supplier checks, fraud defense & warranty logs.
                  </p>
                </div>

                <div className="card-3d-surface rounded-xl p-4">
                  <TrendingUp className="h-5 w-5 text-amber-400 mb-2" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Weekly Accountability
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Present your 10-point business report in weekly online meetings.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 3D Illustration of Digital Tools & Management Ecosystem */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-2xl border border-blue-500/30 bg-[#0d1838] shadow-[0_24px_60px_-15px_rgba(37,99,235,0.35)]">
                {!ecosystemError ? (
                  <img
                    src={IMAGES.toolsEcosystem}
                    alt="3D illustration of digital tools, business analytics, financial metrics, and online management ecosystem"
                    referrerPolicy="no-referrer"
                    onError={() => setEcosystemError(true)}
                    className="w-full h-full min-h-[320px] object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center">
                    <Cpu className="h-10 w-10 text-cyan-400 mb-3" />
                    <p className="font-display text-lg font-semibold text-white">
                      Digital Tools Business Ecosystem
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1838]/90 via-transparent to-transparent"
                />

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-400/25 bg-[#112047]/90 px-4 py-3">
                  <span className="text-xs font-semibold text-white">
                    End-to-End Business Infrastructure
                  </span>
                  <span className="text-xs text-cyan-300">
                    Sourcing · Pricing · Ads · Management Website
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTRUCTORS SECTION: Individual 3D Character Presentations */}
      <section
        id="instructors"
        className="relative overflow-hidden bg-[#162957] bg-tech-grid py-20 lg:py-28 border-t border-blue-500/15"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.14),transparent_65%)]"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-14">
            <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Academy Leadership & Mentors
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Learn Directly From All Three Course Instructors
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Every pillar of the 20-day curriculum is taught by specialized instructors guiding
              your foundation, supplier verification, marketing execution, and weekly progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {INSTRUCTORS.map((instructor) => (
              <article
                key={instructor.id}
                className={`card-3d-surface flex flex-col overflow-hidden rounded-2xl ${
                  instructor.isMain
                    ? 'border-amber-400/45 shadow-[0_24px_60px_-12px_rgba(37,99,235,0.45)] md:-translate-y-2'
                    : ''
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0d1838]">
                  <img
                    src={instructor.image}
                    alt={`${instructor.roleTitle} 3D character portrait`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112047] via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
                    <span className={instructor.isMain ? 'text-amber-300' : 'text-cyan-300'}>
                      {instructor.positionLabel} POSITION
                    </span>
                    {instructor.isMain && (
                      <>
                        <span aria-hidden="true" className="text-slate-500">·</span>
                        <span className="text-blue-300">LEAD MENTOR</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {instructor.roleTitle}
                  </h3>
                  <p className="text-xs font-medium text-cyan-200">{instructor.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed flex-1">
                    {instructor.description}
                  </p>

                  <div className="pt-3 border-t border-blue-500/20 space-y-1.5">
                    {instructor.focusAreas.map((area) => (
                      <div key={area} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
