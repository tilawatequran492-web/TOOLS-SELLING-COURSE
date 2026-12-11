import { ArrowUpRight, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { BRAND_LOGO, WHATSAPP_NUMBER_DISPLAY, getWhatsAppUrl } from '../data/courseData';

const QUICK_INQUIRY_TOPICS = [
  'Course Enrollment & Next Batch Details',
  '20-Day Curriculum & Live Practical Classes',
  'Free Bonuses (CapCut AI Lab, Muse AI, Management Website)',
];

export function ContactAndFooter() {
  const [selectedTopic, setSelectedTopic] = useState(QUICK_INQUIRY_TOPICS[0]);
  const [studentName, setStudentName] = useState('');

  const composedMessage = `Assalam-o-Alaikum${
    studentName.trim() ? `, my name is ${studentName.trim()}` : ''
  }. I am interested in Tool Selling Master Course regarding: ${selectedTopic}. Please share complete enrollment information.`;

  return (
    <>
      {/* 13. CONTACT & WHATSAPP SECTION */}
      <section
        id="contact"
        className="relative overflow-hidden bg-gradient-to-b from-[#112047] via-[#162957] to-[#0d1838] py-20 lg:py-28 border-t border-blue-400/25"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-blue-600/18 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-cyan-400/35 bg-[#112047]/95 p-6 sm:p-10 lg:p-12 shadow-[0_30px_80px_-20px_rgba(29,78,216,0.5)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Contact Callout & Direct WhatsApp CTA */}
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Direct Admissions & Course Support
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                  READY TO START YOUR DIGITAL TOOL SELLING BUSINESS?
                </h2>

                <p className="text-base text-slate-300 leading-relaxed">
                  Get in touch with us for Tool Selling Master Course information and enrollment
                  inquiries.
                </p>

                <div className="flex items-center gap-3 rounded-xl border border-blue-500/25 bg-[#0d1838] px-4 py-3.5 w-fit">
                  <PhoneCall className="h-5 w-5 text-cyan-400 shrink-0" />
                  <div>
                    <div className="text-[11px] font-medium text-slate-400 uppercase">
                      Official WhatsApp Number
                    </div>
                    <div className="font-mono-tabular text-lg font-bold text-white">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl(composedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-primary rounded-xl px-7 py-4 text-sm sm:text-base font-extrabold tracking-wide whitespace-nowrap"
                  >
                    <MessageCircle className="h-5 w-5 text-emerald-300" />
                    <span>CONTACT US ON WHATSAPP</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right: Quick Inquiry Message Composer + 3D Contact Visual */}
              <div className="lg:col-span-5 rounded-2xl border border-blue-500/25 bg-[#0d1838] p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Quick WhatsApp Inquiry Composer</span>
                </div>

                <label className="block text-xs">
                  <span className="text-slate-300 font-medium">Your Name (Optional)</span>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-lg border border-blue-500/25 bg-[#112047] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </label>

                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-300">Select Inquiry Topic</div>
                  <div className="space-y-2">
                    {QUICK_INQUIRY_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                          selectedTopic === topic
                            ? 'border-cyan-400/60 bg-blue-600/20 text-white'
                            : 'border-blue-500/20 bg-[#112047] text-slate-300 hover:border-blue-400/40'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(composedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-secondary w-full rounded-xl px-4 py-3 text-xs font-bold tracking-wide"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>SEND INQUIRY ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FOOTER DESIGN */}
      <footer className="relative bg-[#0d1838] border-t border-blue-500/25 pt-14 pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-blue-500/15">
            {/* Brand & Intro */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_LOGO}
                  alt="Tool Selling Master Logo"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 shrink-0 rounded-full object-cover border border-cyan-400/40 shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                />
                <span className="font-display text-base font-bold text-white">
                  TOOL SELLING MASTER
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                20 Days Complete Professional Training combining business theory and live practical
                execution. Learn Digital Tools. Build Your Business. Grow Professionally.
              </p>
            </div>

            {/* Website Navigation */}
            <div>
              <h3 className="font-display text-sm font-bold text-white mb-3">Navigation</h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#home" className="hover:text-cyan-300 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-cyan-300 transition-colors">About</a></li>
                <li><a href="#instructors" className="hover:text-cyan-300 transition-colors">Instructors</a></li>
                <li><a href="#training-program" className="hover:text-cyan-300 transition-colors">Training Program</a></li>
                <li><a href="#weekly-reports" className="hover:text-cyan-300 transition-colors">Weekly Reports</a></li>
              </ul>
            </div>

            {/* Course & Bonuses */}
            <div>
              <h3 className="font-display text-sm font-bold text-white mb-3">
                Program & Free Bonuses
              </h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#course-information" className="hover:text-cyan-300 transition-colors">Course Information (20 Days)</a></li>
                <li><a href="#free-bonuses" className="hover:text-cyan-300 transition-colors">CapCut AI Lab (CapCut Pro)</a></li>
                <li><a href="#free-bonuses" className="hover:text-cyan-300 transition-colors">Muse AI (8 Accounts FREE)</a></li>
                <li><a href="#management-website" className="hover:text-cyan-300 transition-colors">Free Management Website</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-sm font-bold text-white mb-3">
                Contact Information
              </h3>
              <div className="space-y-2.5 text-xs text-slate-400">
                <div>WhatsApp Support & Enrollment:</div>
                <div className="font-mono-tabular text-sm font-bold text-cyan-300">
                  {WHATSAPP_NUMBER_DISPLAY}
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-cyan-300 transition-colors pt-1"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div>Tool Selling Master Course · 20 Days Complete Professional Training</div>
            <div>Theory + Live Practical Classes · WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</div>
          </div>
        </div>
      </footer>
    </>
  );
}
