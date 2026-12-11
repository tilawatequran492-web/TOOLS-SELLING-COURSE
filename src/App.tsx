/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AboutAndInstructors } from './components/AboutAndInstructors';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FreeBonusesSection } from './components/FreeBonusesSection';
import { HeroSection } from './components/HeroSection';
import { ManagementWebsiteSection } from './components/ManagementWebsiteSection';
import { Navbar } from './components/Navbar';
import { ObjectiveAndInfoSection } from './components/ObjectiveAndInfoSection';
import { TrainingProgramSection } from './components/TrainingProgramSection';
import { WeeklyReportSection } from './components/WeeklyReportSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0d1838] text-slate-100">
        <Navbar />
        <main>
          <HeroSection />
          <AboutAndInstructors />
          <WhyChooseUsSection />
          <TrainingProgramSection />
          <FreeBonusesSection />
          <ManagementWebsiteSection />
          <WeeklyReportSection />
          <ObjectiveAndInfoSection />
          <ContactAndFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
