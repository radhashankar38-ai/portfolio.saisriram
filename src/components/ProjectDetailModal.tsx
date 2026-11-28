import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, X } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[78vh] rounded-2xl overflow-hidden bg-[#050507] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.92)] flex flex-col font-google-sans animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#050507] border-b border-white/10">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            System Architecture Breakdown
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-[#0b0b0e] hover:bg-white/15 text-zinc-300 hover:text-white border border-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 bg-[#050507] text-white custom-scrollbar">
          {/* Title & Tagline */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#0b0b0e] border border-white/15 text-zinc-300">
                {project.category}
              </span>
              <span className="text-[11px] font-medium text-zinc-400">
                Live Cloud Deployment
              </span>
            </div>
            <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Quick Metrics */}
          {project.metrics && (
            <div className="flex flex-wrap gap-1.5">
              {project.metrics.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center text-[11px] px-2.5 py-1 rounded-full bg-[#09090c] border border-white/15 text-zinc-200 font-medium tracking-tight"
                >
                  {m}
                </span>
              ))}
            </div>
          )}

          {/* Architecture Overview */}
          {project.architecture?.overview && (
            <div className="p-3.5 sm:p-4 rounded-xl bg-[#09090c] border border-white/10">
              <div className="text-[11px] uppercase font-semibold tracking-wider text-zinc-400 mb-1.5">
                Architecture Overview
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                {project.architecture.overview}
              </p>
            </div>
          )}

          {/* Data Flow Pipeline */}
          {project.architecture?.dataFlow && (
            <div className="p-3.5 sm:p-4 rounded-xl bg-[#09090c] border border-white/10">
              <div className="text-[11px] uppercase font-semibold tracking-wider text-zinc-400 mb-2">
                Data Flow Pipeline
              </div>
              <div className="p-3 rounded-lg bg-black border border-white/10 text-xs text-zinc-200 leading-relaxed overflow-x-auto">
                {project.architecture.dataFlow}
              </div>
            </div>
          )}

          {/* SHAP Explainability & ML Scoring */}
          {project.architecture?.shapExplainability && (
            <div className="p-3.5 sm:p-4 rounded-xl bg-[#09090c] border border-white/10">
              <div className="text-[11px] uppercase font-semibold tracking-wider text-zinc-400 mb-1.5">
                SHAP Explainability & ML Feature Attribution
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                {project.architecture.shapExplainability}
              </p>
            </div>
          )}

          {/* Edge Cases & Failure Modes */}
          {project.architecture?.failureModes && (
            <div className="p-3.5 sm:p-4 rounded-xl bg-[#09090c] border border-white/10">
              <div className="text-[11px] uppercase font-semibold tracking-wider text-zinc-400 mb-1.5">
                Failure Modes & Fault Tolerance
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                {project.architecture.failureModes}
              </p>
            </div>
          )}

          {/* Tech Stack Breakdown */}
          <div>
            <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Technologies & Infrastructure
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-[#09090c] text-zinc-200 border border-white/10 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links Bar */}
          <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-zinc-200 text-black transition-colors"
              >
                Launch Live System
              </a>
            )}

            {project.landingUrl && (
              <a
                href={project.landingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#0b0b0e] hover:bg-white/10 text-zinc-200 hover:text-white border border-white/15 transition-colors"
              >
                Landing Page
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#0b0b0e] hover:bg-white/10 text-zinc-200 hover:text-white border border-white/15 transition-colors"
              >
                Source Code
              </a>
            )}

            {project.demoDriveUrl && (
              <a
                href={project.demoDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#0b0b0e] hover:bg-white/10 text-zinc-200 hover:text-white border border-white/15 transition-colors"
              >
                Demo Video & Assets
              </a>
            )}

            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-zinc-200 text-black transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{project.downloadLabel || 'Download APK'}</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="ml-auto px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Close [ESC]
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
