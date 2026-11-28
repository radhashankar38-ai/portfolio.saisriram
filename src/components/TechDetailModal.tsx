import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { TechDetail } from '../data/techDetails';

interface TechDetailModalProps {
  tech: TechDetail | null;
  onClose: () => void;
}

export const TechDetailModal: React.FC<TechDetailModalProps> = ({ tech, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (tech) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tech, onClose]);

  if (!tech || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tech-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[76vh] overflow-y-auto rounded-2xl bg-[#050507] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.92)] p-4 sm:p-5 text-white font-google-sans transition-all custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-3.5 right-3.5 p-1.5 rounded-lg bg-[#0b0b0e] hover:bg-white/15 text-zinc-300 hover:text-white transition-colors border border-white/15 cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Section */}
        <div className="flex items-center gap-3.5 pb-4 pr-8 border-b border-white/10">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-[#0a0a0d] border border-white/15 text-white flex-shrink-0">
            {tech.icon}
          </div>

          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="tech-modal-title" className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {tech.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#0b0b0e] border border-white/15 text-zinc-300">
                {tech.category}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="text-zinc-200 font-medium">{tech.level}</span>
              <span className="text-zinc-600">/</span>
              <span>
                Proficiency: <strong className="text-white font-semibold">{tech.proficiencyScore}%</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Body content */}
        <div className="mt-4 space-y-4">
          {/* Progress & Engineering Journey */}
          <div className="rounded-xl p-3.5 sm:p-4 bg-[#09090c] border border-white/10">
            <div className="mb-2 text-zinc-400 text-[11px] uppercase tracking-wider font-semibold">
              Technical Progress & Engineering Journey
            </div>
            <p className="text-zinc-300 text-xs sm:text-[13px] leading-relaxed">
              {tech.progressJourney}
            </p>

            {/* Core Competencies Bullets */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold block mb-2">
                Core Architectural Competencies
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {tech.capabilities.map((cap, i) => (
                  <div key={i} className="text-xs text-zinc-300 leading-relaxed">
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Where Applied in Projects */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="text-white text-sm font-semibold tracking-tight">
                Applied in Production & Flagship Projects
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#0b0b0e] border border-white/15 text-zinc-300">
                {tech.appliedProjects.length} {tech.appliedProjects.length === 1 ? 'Deployment' : 'Deployments'}
              </span>
            </div>

            <div className="space-y-2.5">
              {tech.appliedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl p-3 sm:p-3.5 bg-[#09090c] border border-white/10 hover:border-white/25 transition-colors"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {proj.name}
                    </h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      Role: {proj.role}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed mt-1.5">
                    {proj.description}
                  </p>

                  <div className="mt-2 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-zinc-500">Key Engineering Impact:</span>
                    <span className="text-zinc-200 font-medium">{proj.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-400">
          <span>Interactive Technical Portfolio System</span>
          {tech.officialDocUrl && (
            <a
              href={tech.officialDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white transition-colors underline underline-offset-4"
            >
              Official Documentation
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
