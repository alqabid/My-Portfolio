import React from 'react';
import { Code2, Server, Palette, Cpu } from 'lucide-react';
import { CursorType } from '../types';

interface SkillConstellationProps {
  onSetCursor?: (type: CursorType, text?: string) => void;
}

interface SkillItem {
  name: string;
  level: string;
  pct: number;
  logo: string;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  description: string;
  skills: SkillItem[];
}

export const SkillConstellation: React.FC<SkillConstellationProps> = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Engineering',
      icon: Code2,
      accent: 'from-sky-500 to-cyan-400',
      description: 'Modern component-driven web interfaces, state management, and responsive layouts.',
      skills: [
        { name: 'React', level: 'Advanced', pct: 92, logo: '/skills/react.svg' },
        { name: 'TypeScript', level: 'Proficient', pct: 86, logo: '/skills/typescript.svg' },
        { name: 'JavaScript (ES6+)', level: 'Advanced', pct: 94, logo: '/skills/javascript.svg' },
        { name: 'Tailwind CSS', level: 'Advanced', pct: 95, logo: '/skills/tailwindcss.svg' },
        { name: 'Vite', level: 'Proficient', pct: 88, logo: '/skills/vite.svg' },
        { name: 'HTML5 & CSS3', level: 'Advanced', pct: 96, logo: '/skills/html5.svg' }
      ]
    },
    {
      title: 'Backend & APIs',
      icon: Server,
      accent: 'from-emerald-500 to-teal-400',
      description: 'REST API design, backend integration, and microservices.',
      skills: [
        { name: 'Python', level: 'Proficient', pct: 88, logo: '/skills/python.svg' },
        { name: 'FastAPI', level: 'Proficient', pct: 85, logo: '/skills/fastapi.svg' },
        { name: 'REST APIs & Integration', level: 'Proficient', pct: 90, logo: '/skills/postman.svg' },
        { name: 'SQL & Databases', level: 'Working', pct: 80, logo: '/skills/postgresql.svg' },
        { name: 'Node.js', level: 'Working', pct: 78, logo: '/skills/nodejs.svg' },
        { name: 'Java, C++, C#, PHP', level: 'Academic/Working', pct: 82, logo: '/skills/java.svg' }
      ]
    },
    {
      title: 'UI/UX & Graphic Design',
      icon: Palette,
      accent: 'from-violet-500 to-fuchsia-400',
      description: 'High-converting promotional marketing materials, flyers, and interface design.',
      skills: [
        { name: 'Canva (Advanced)', level: 'Expert', pct: 96, logo: '/skills/canva.png' },
        { name: 'Affinity', level: 'Advanced', pct: 90, logo: '/skills/affinity.png' },
        { name: 'Figma', level: 'Proficient', pct: 85, logo: '/skills/figma.svg' },
        { name: 'FFmpeg & Video Media', level: 'Proficient', pct: 86, logo: '/skills/ffmpeg.svg' },
        { name: 'GitHub & Design Ops', level: 'Advanced', pct: 90, logo: '/skills/github.svg' }
      ]
    },
    {
      title: 'AI & Extended Reality',
      icon: Cpu,
      accent: 'from-amber-500 to-orange-400',
      description: 'Computer vision classification, augmented reality lenses, and rapid AI tooling.',
      skills: [
        { name: 'Snapchat Lens Studio', level: 'Advanced', pct: 92, logo: '/skills/lens-studio.png' },
        { name: 'TensorFlow / CNNs', level: 'Applied', pct: 84, logo: '/skills/tensorflow.svg' },
        { name: 'Gemini & Prompt AI', level: 'Advanced', pct: 94, logo: '/skills/gemini.svg' },
        { name: 'OpenCV Vision', level: 'Applied', pct: 82, logo: '/skills/opencv.svg' },
        { name: 'Blender / 3D AR Assets', level: 'Proficient', pct: 86, logo: '/skills/blender.svg' },
        { name: 'Vercel Cloud Deploy', level: 'Advanced', pct: 93, logo: '/skills/vercel.svg' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-10 sm:py-16 px-0 sm:px-4 max-w-7xl mx-auto w-full min-w-0">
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

      {/* Categories Grid (Editorial Studio Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.title}
              className="rounded-3xl bg-neutral-100/80 border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-neutral-950">
                      {category.title}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Visual Skills Grid with Raw App & Tech Logos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex flex-col gap-2.5"
                    >
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-neutral-50 border border-neutral-200/70 flex items-center justify-center p-1.5 shrink-0">
                            <img
                              src={skill.logo}
                              alt={`${skill.name} logo`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span className="text-xs font-semibold text-neutral-950 truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-neutral-500 shrink-0">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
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
