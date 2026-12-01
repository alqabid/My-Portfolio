import React from 'react';
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const AboutSection: React.FC = () => {
  const { personalInfo: PERSONAL_INFO, experience } = usePortfolio();

  // Active current experience item (Juni Ghana Limited)
  const currentExp = experience.find((e) =>
    e.company.toUpperCase().includes('JUNI GHANA')
  ) || experience[0];

  return (
    <section id="about" className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Section Header */}
      <div>
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-1">
          Career & Credentials
        </span>
        <h2 className="text-2xl sm:text-4xl font-display font-bold text-neutral-950 tracking-tight">
          Professional Experience & Education
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Current Experience: Juni Ghana Limited */}
        <div className="lg:col-span-7 rounded-3xl bg-neutral-100/80 border border-neutral-200/70 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-neutral-500 mb-1">
                <span className="font-semibold text-neutral-900">Current Role</span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 rounded-full editorial-copper-pill text-[11px] font-semibold">
                  National Service
                </span>
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-950">
                {currentExp?.company || 'Juni Ghana Limited'}
              </h3>
              <p className="text-sm font-semibold text-neutral-700 mt-0.5">
                {currentExp?.role || 'National Service Personnel | Software Engineer'}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-600 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200/80">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                Accra, Ghana
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-neutral-950">
                Oct 2026 – Present
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Contributing to software development activities in a fast-paced FinTech environment, developing responsive web application interfaces and collaborating on REST API integrations.
          </p>

          <div className="space-y-2 pt-1">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Key Contributions
            </h4>
            <div className="space-y-2">
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/70 flex items-start gap-2.5 text-xs text-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
                <span>Develop modern web interfaces using <strong className="text-neutral-950">React, JavaScript, and TypeScript</strong>.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/70 flex items-start gap-2.5 text-xs text-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
                <span>Collaborate with senior engineers on client-facing features and backend API consumption.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/70 flex items-start gap-2.5 text-xs text-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
                <span>Participate in code reviews, testing, and debugging to maintain system quality.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education & Technical Foundations */}
        <div className="lg:col-span-5 rounded-3xl editorial-dark-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <GraduationCap className="w-4 h-4 text-white" />
              <span className="font-semibold text-white">Academic Foundation</span>
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-white">
                BSc in Computer Science &amp; Engineering
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                University of Mines and Technology (UMaT)
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">
                Class of 2026 · Tarkwa, Western Region, Ghana
              </p>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                Core Competencies:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Algorithms & Data Structures', 'Software Engineering', 'Computer Vision & AI', 'Web Architecture', 'Database Systems', 'Object-Oriented Design'].map((course, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-neutral-200">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
            <span>Engineering Discipline</span>
            <span className="font-semibold text-white">Full-Stack &amp; Applied AI</span>
          </div>
        </div>
      </div>
    </section>
  );
};

