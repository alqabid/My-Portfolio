import React from 'react';
import { Code2, Server, Palette, Cpu } from 'lucide-react';
import { CursorType } from '../types';

interface SkillConstellationProps {
  onSetCursor?: (type: CursorType, text?: string) => void;
}

export const SkillConstellation: React.FC<SkillConstellationProps> = () => {
  const skillCategories = [
    {
      title: 'Frontend Engineering',
      icon: Code2,
      accent: 'from-sky-500 to-cyan-400',
      description: 'Modern component-driven web interfaces, state management, and responsive layouts.',
      skills: [
        { name: 'React', level: 'Advanced', pct: 92 },
        { name: 'TypeScript', level: 'Proficient', pct: 86 },
        { name: 'JavaScript (ES6+)', level: 'Advanced', pct: 94 },
        { name: 'Tailwind CSS', level: 'Advanced', pct: 95 },
        { name: 'Vite', level: 'Proficient', pct: 88 },
        { name: 'HTML5 & CSS3', level: 'Advanced', pct: 96 }
      ]
    },
    {
      title: 'Backend & APIs',
      icon: Server,
      accent: 'from-emerald-500 to-teal-400',
      description: 'REST API design, backend integration, and microservices.',
      skills: [
        { name: 'Python', level: 'Proficient', pct: 88 },
        { name: 'FastAPI', level: 'Proficient', pct: 85 },
        { name: 'REST APIs & Integration', level: 'Proficient', pct: 90 },
        { name: 'SQL & Databases', level: 'Working', pct: 80 },
        { name: 'Node.js', level: 'Working', pct: 78 },
        { name: 'Java, C++, C#, PHP', level: 'Academic/Working', pct: 82 }
      ]
    },
    {
      title: 'UI/UX & Graphic Design',
      icon: Palette,
      accent: 'from-violet-500 to-fuchsia-400',
      description: 'High-converting promotional marketing materials, flyers, and interface design.',
      skills: [
        { name: 'Canva (Advanced)', level: 'Expert', pct: 96 },
        { name: 'Affinity', level: 'Advanced', pct: 90 },
        { name: 'Figma', level: 'Proficient', pct: 85 },
        { name: 'Visual Brand Identity', level: 'Advanced', pct: 92 },
        { name: 'Event Flyer Design', level: 'Expert', pct: 95 },
        { name: 'High-CTR Asset Creation', level: 'Advanced', pct: 90 }
      ]
    },
    {
      title: 'AI & Extended Reality',
      icon: Cpu,
      accent: 'from-amber-500 to-orange-400',
      description: 'Computer vision classification, augmented reality lenses, and rapid AI tooling.',
      skills: [
        { name: 'Snapchat Lens Studio', level: 'Advanced', pct: 92 },
        { name: 'Computer Vision (CNNs)', level: 'Applied', pct: 84 },
        { name: 'Prompt Engineering', level: 'Advanced', pct: 94 },
        { name: 'Model Evaluation', level: 'Applied', pct: 82 },
        { name: '3D AR Assets', level: 'Proficient', pct: 86 },
        { name: 'Rapid Prototyping', level: 'Advanced', pct: 93 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
          Competencies &amp; Tools
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-950 tracking-tight mb-4">
          Technical Expertise &amp; Stack
        </h2>
        <p className="text-base sm:text-lg text-slate-700 max-w-3xl leading-relaxed">
          Combining computer science fundamentals with modern production frameworks, visual artistry, and augmented reality development.
        </p>
      </div>

      {/* Categories Grid (3D Liquid Glass Cards with Visual Skill Bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.title}
              className="rounded-3xl liquid-glass-card liquid-glass-card-hover p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-2xl liquid-btn-dark text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-slate-950">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Visual Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-2xl liquid-glass-subcard flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 truncate">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-medium text-slate-500 shrink-0">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-900/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${category.accent}`}
                          style={{ width: `${skill.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
