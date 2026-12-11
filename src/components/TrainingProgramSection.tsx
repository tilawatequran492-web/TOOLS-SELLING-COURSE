import { Check, ChevronDown, Layers } from 'lucide-react';
import { useState } from 'react';
import { CURRICULUM_WEEKS } from '../data/courseData';

export function TrainingProgramSection() {
  const [selectedWeek, setSelectedWeek] = useState<string>('all');
  const [expandedDays, setExpandedDays] = useState<number[]>([1, 6, 11, 16, 20]);
  const [reviewedDays, setReviewedDays] = useState<number[]>([1]);

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const toggleReviewed = (dayNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setReviewedDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const expandAll = () => {
    setExpandedDays(Array.from({ length: 20 }, (_, i) => i + 1));
  };

  const collapseAll = () => {
    setExpandedDays([]);
  };

  const visibleWeeks =
    selectedWeek === 'all'
      ? CURRICULUM_WEEKS
      : CURRICULUM_WEEKS.filter((w) => w.id === selectedWeek);

  const progressPercent = Math.round((reviewedDays.length / 20) * 100);

  return (
    <section
      id="training-program"
      className="relative overflow-hidden bg-[#0d1838] py-20 lg:py-28 border-t border-blue-500/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-10">
          <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            20 Days Complete Curriculum
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Structured Four-Week Training Program
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every training day combines theoretical clarity with practical execution. Expand any
            day below to inspect its topics and live practical task.
          </p>
        </div>

        {/* Interactive Curriculum Controls & Animated Progress Bar */}
        <div className="mb-10 rounded-2xl border border-blue-500/25 bg-[#112047] p-4 sm:p-6 shadow-[0_18px_40px_rgba(2,6,23,0.7)]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Week Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedWeek('all')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedWeek === 'all'
                    ? 'bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.5)]'
                    : 'bg-[#1c3369] text-slate-300 hover:text-white border border-blue-500/20'
                }`}
              >
                All 20 Days
              </button>
              {CURRICULUM_WEEKS.map((week) => (
                <button
                  key={week.id}
                  type="button"
                  onClick={() => setSelectedWeek(week.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedWeek === week.id
                      ? 'bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.5)]'
                      : 'bg-[#1c3369] text-slate-300 hover:text-white border border-blue-500/20'
                  }`}
                >
                  {week.weekNumber}
                </button>
              ))}
            </div>

            {/* Expand/Collapse & Progress Counter */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg border border-blue-500/25 bg-[#1c3369] px-3 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-400/50 hover:text-white transition-colors whitespace-nowrap"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg border border-blue-500/25 bg-[#1c3369] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-blue-400/50 hover:text-white transition-colors whitespace-nowrap"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Animated Curriculum Progress Indicator */}
          <div className="mt-5 pt-4 border-t border-blue-500/15">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-slate-300">
                Syllabus Checklist Progress (Click any day badge to mark reviewed)
              </span>
              <span className="font-mono-tabular font-semibold text-cyan-300">
                {reviewedDays.length} / 20 Days ({progressPercent}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1c3369] border border-blue-500/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-400 transition-all duration-300"
                style={{ width: `${Math.max(progressPercent, 3)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Four Weekly Sections */}
        <div className="space-y-10">
          {visibleWeeks.map((week) => (
            <div
              key={week.id}
              className="rounded-2xl border border-blue-500/25 bg-[#112047]/85 p-5 sm:p-7"
            >
              {/* Week Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 mb-6 border-b border-blue-500/20">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300">
                    <Layers className="h-4 w-4 text-cyan-400" />
                    <span>
                      {week.weekNumber} – {week.title}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1.5">{week.subtitle}</p>
                </div>
                <div className="font-mono-tabular text-xs font-semibold text-cyan-300 whitespace-nowrap">
                  Days {String(week.days[0].day).padStart(2, '0')}–
                  {String(week.days[week.days.length - 1].day).padStart(2, '0')}
                </div>
              </div>

              {/* Day Cards with Expandable Accordions */}
              <div className="space-y-3">
                {week.days.map((dayItem) => {
                  const isOpen = expandedDays.includes(dayItem.day);
                  const isReviewed = reviewedDays.includes(dayItem.day);
                  return (
                    <div
                      key={dayItem.day}
                      className={`rounded-xl border transition-colors duration-200 ${
                        isOpen
                          ? 'border-cyan-400/45 bg-[#162957]'
                          : 'border-blue-500/20 bg-[#0d1838]/80 hover:border-blue-400/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(dayItem.day)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                          {/* Interactive Day Number Badge */}
                          <span
                            role="button"
                            tabIndex={0}
                            title="Mark day as reviewed"
                            onClick={(e) => toggleReviewed(dayItem.day, e)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleReviewed(dayItem.day, e as unknown as React.MouseEvent);
                              }
                            }}
                            className={`font-mono-tabular flex h-10 w-16 shrink-0 items-center justify-center gap-1 rounded-lg border text-xs font-bold transition-colors ${
                              isReviewed
                                ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                                : 'border-blue-500/35 bg-[#1c3369] text-blue-200 hover:border-cyan-400/50'
                            }`}
                          >
                            {isReviewed && <Check className="h-3.5 w-3.5 text-cyan-300" />}
                            DAY {String(dayItem.day).padStart(2, '0')}
                          </span>

                          <div className="min-w-0">
                            <h3 className="font-display text-base sm:text-lg font-semibold text-white leading-snug">
                              {dayItem.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 line-clamp-1">
                              {dayItem.summary}
                            </p>
                          </div>
                        </div>

                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-blue-500/20 px-4 sm:px-5 pb-5 pt-4 space-y-4">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 space-y-2">
                              <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                                Training Topics Covered
                              </div>
                              <ul className="space-y-2">
                                {dayItem.topics.map((topic) => (
                                  <li
                                    key={topic}
                                    className="flex items-start gap-2.5 text-sm text-slate-200"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                                    />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="lg:col-span-4 rounded-xl border border-amber-400/25 bg-[#112047] p-4">
                              <div className="text-xs font-semibold tracking-wider text-amber-300 uppercase mb-1.5">
                                Live Practical Task
                              </div>
                              <p className="text-sm text-slate-200 leading-relaxed">
                                {dayItem.practicalTask}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
