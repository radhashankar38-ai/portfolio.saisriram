import React from 'react';
import { BookOpen, ExternalLink, FileText, BookmarkCheck } from 'lucide-react';
import { caseStudiesData } from '../data/caseStudies';

export const CaseStudies: React.FC = () => {
  return (
    <section id="research" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-left max-w-4xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-teal-950/70 border border-teal-800/50 text-teal-300 mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>ACADEMIC & APPLIED RESEARCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight mb-4">
            Technical Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">Engineering Monographs</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            In-depth engineering analyses spanning sub-cubic algorithmic optimization, statutory cyber forensics, and low-level register embedded systems.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudiesData.map((study) => (
            <div
              key={study.id}
              className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between border-slate-800/80 hover:border-teal-500/40 group relative overflow-hidden"
            >
              <div>
                {/* Header Icon */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 group-hover:border-teal-500/40 transition-colors">
                    <FileText className="w-5 h-5 text-teal-400" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-teal-400 font-semibold">
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>Peer Document</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-teal-300 transition-colors">
                  {study.title}
                </h3>

                <p className="text-xs font-mono text-cyan-300 mb-3">
                  {study.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-sans">
                  {study.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-800/60">
                <a
                  href={study.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600/30 hover:bg-teal-600/50 border border-teal-500/40 text-teal-200 shadow-md shadow-teal-500/10 transition-all hover:scale-[1.02]"
                >
                  <span>Read Full Monograph</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
