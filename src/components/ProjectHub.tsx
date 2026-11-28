import React, { useState } from 'react';
import { Download, ExternalLink, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project, ProjectCategory } from '../types';
import { projectsData } from '../data/projects';
import FlipCard from './FlipCard';
import TechText from './TechText';
import { GeistSans } from 'geist/font/sans';

interface ProjectHubProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectHub: React.FC<ProjectHubProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const categories: ProjectCategory[] = [
    'All',
    'Flagship Systems',
    'AI & Multimodal',
    'Full-Stack Web',
    'Mobile & Systems',
    '3D & Creative'
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Flagship Systems') return p.tier === 'flagship';
    return p.category === activeCategory;
  });

  const flagshipProjects = filteredProjects.filter((p) => p.tier === 'flagship');
  const specializedProjects = filteredProjects.filter((p) => p.tier === 'specialized');

  const renderCardFront = (project: Project) => (
    <div className="relative w-full h-full overflow-hidden rounded-[20px] group bg-[#060608] font-google-sans">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-black/45" />

      {/* Top badge */}
      <div className="absolute top-3.5 right-3.5 pointer-events-none z-10">
        <span className="text-[10px] font-google-sans tracking-wider uppercase font-semibold px-2.5 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/15 text-zinc-200">
          {project.category}
        </span>
      </div>

      {/* Bottom Title Bar with Uiverse Flip Button */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 flex items-end justify-between gap-3 bg-gradient-to-t from-[#050507] via-[#050507]/90 to-transparent">
        <div className="min-w-0 flex-1">
          <h4 className="text-base sm:text-lg font-bold font-google-sans text-white tracking-tight drop-shadow-md truncate">
            {project.title}
          </h4>
        </div>
        <div className="flip-uiverse-btn type1 shrink-0 font-google-sans">
          <span className="btn-txt">Flip</span>
        </div>
      </div>

      {/* Subtle Monochrome Rim Highlight */}
      <div className="absolute inset-0 rounded-[20px] pointer-events-none border border-white/15 transition-opacity duration-300" />
    </div>
  );

  const renderCardBack = (project: Project) => (
    <div
      className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between overflow-y-auto rounded-[20px] border border-white/15 text-left select-text font-google-sans"
      style={{
        background: 'linear-gradient(180deg, #0b0b0e 0%, #050507 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)'
      }}
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-end gap-2 mb-2.5">
          <span className="text-[10px] font-google-sans tracking-wider uppercase font-semibold px-2.5 py-1 rounded-full bg-black border border-white/15 text-zinc-300">
            {project.category}
          </span>
        </div>

        <h4 className="text-base sm:text-lg font-bold font-google-sans text-white mb-2.5 tracking-tight">
          {project.title}
        </h4>

        <p className="text-xs text-zinc-300 font-google-sans leading-relaxed mb-3.5 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics Chips */}
        {project.metrics && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.metrics.slice(0, 3).map((m) => (
              <span
                key={m}
                className="inline-flex items-center text-[10px] font-google-sans font-medium px-2.5 py-0.5 rounded-md bg-black border border-white/15 text-zinc-200 tracking-tight"
              >
                <span>{m}</span>
              </span>
            ))}
          </div>
        )}

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1 pt-2.5 mb-3 border-t border-white/10">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-google-sans px-2 py-0.5 rounded bg-zinc-950 text-zinc-300 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* White Action Buttons Row */}
      <div
        className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2 mt-auto z-10 font-google-sans"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shadow-sm transition-all hover:scale-[1.02]"
          >
            <span>Live</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shadow-sm transition-all hover:scale-[1.02]"
          >
            <GithubIcon className="w-3 h-3" />
            <span>Code</span>
          </a>
        )}

        {project.demoDriveUrl && (
          <a
            href={project.demoDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shadow-sm transition-all hover:scale-[1.02]"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Drive</span>
          </a>
        )}

        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shadow-sm transition-all hover:scale-[1.02]"
          >
            <Download className="w-3 h-3" />
            <span>{project.downloadLabel || 'Download'}</span>
          </a>
        )}

        {project.architecture && (
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shadow-sm transition-all hover:scale-[1.02] ml-auto cursor-pointer"
          >
            <Layers className="w-3 h-3" />
            <span>Details</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-left max-w-4xl mb-14">
          <h2 className={`text-3xl sm:text-5xl font-bold text-white tracking-tight mb-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 ${GeistSans.className}`}>
            <span>Projects &</span>
            <span className="inline-block relative h-10 sm:h-14 w-[280px] sm:w-[430px] max-w-full">
              <TechText
                text="Live Deployments"
                valign="center"
                align="left"
                fontWeight={700}
                fontSize={48}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                intro="assemble"
                introDuration={0.75}
                clickKick
                guides={false}
                fontFamily="'Geist Sans', -apple-system, sans-serif"
                letterSpacing={-0.02}
                accentColor="#00f0ff"
                color="#ffffff"
                reach={120}
                softness={0.7}
                lineStyle="dashed"
                strokeWidth={1.5}
                speed={1}
                bounce={0.4}
                selection={false}
                labels={false}
                draggable
                sweep={false}
                bleed={40}
                marginX={0}
                marginY={0}
              />
            </span>
          </h2>

          {/* National Standing & Location Subline (under Live Deployments, Google Sans) */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4 text-xs font-google-sans text-zinc-300">
            <span className="text-white font-semibold tracking-wide text-xs uppercase">
              HackIndia Top 7%
            </span>
            <span className="text-zinc-600 hidden sm:inline">/</span>
            <span className="text-zinc-200 font-medium text-xs">Rank #3,793 of 53,912</span>
            <span className="text-zinc-600 hidden sm:inline">/</span>
            <span className="text-zinc-400 font-medium text-xs">Coimbatore, India</span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-google-sans">
            Full-stack web applications, explainable AI platforms, and native computer vision systems. Every flagship deployment includes interactive live viewports, verified cloud links, and architectural monographs.
          </p>

          {/* Category Filter Tabs (White / Monochrome Styling) */}
          <div className="flex flex-wrap items-center justify-start gap-2 mt-8">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-google-sans font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black shadow-md shadow-white/10'
                      : 'bg-black/90 border border-white/15 text-zinc-300 hover:text-white hover:border-white/35'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* --- TIER 1: FLAGSHIP ENGINEERING PLATFORMS (FLIPCARD) --- */}
        {flagshipProjects.length > 0 && (
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <h3 className="text-xs font-google-sans uppercase tracking-widest text-zinc-400 font-semibold">
                Tier 1: Flagship Engineering Platforms
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
              {flagshipProjects.map((project) => (
                <FlipCard
                  key={project.id}
                  front={renderCardFront(project)}
                  back={renderCardBack(project)}
                  axis="y"
                  flipOnClick={true}
                  draggable={true}
                  dragDistance={0}
                  tilt={true}
                  tiltMax={10}
                  glare={true}
                  glareOpacity={0.22}
                  hoverScale={1.02}
                  perspective={1100}
                  stiffness={180}
                  damping={22}
                  width="100%"
                  height={440}
                  radius={20}
                  background="#050507"
                  color="#ffffff"
                  shadow={true}
                  shadowColor="#000000"
                  shadowOpacity={0.6}
                />
              ))}
            </div>
          </div>
        )}

        {/* --- TIER 2: SPECIALIZED APPLICATIONS & REPOSITORIES (FLIPCARD) --- */}
        {specializedProjects.length > 0 && (
          <div>
            <div className="flex items-center mb-6">
              <h3 className="text-xs font-google-sans uppercase tracking-widest text-zinc-400 font-semibold">
                Tier 2: Specialized Engineering & Creative Repositories
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
              {specializedProjects.map((project) => (
                <FlipCard
                  key={project.id}
                  front={renderCardFront(project)}
                  back={renderCardBack(project)}
                  axis="y"
                  flipOnClick={true}
                  draggable={true}
                  dragDistance={0}
                  tilt={true}
                  tiltMax={10}
                  glare={true}
                  glareOpacity={0.22}
                  hoverScale={1.02}
                  perspective={1100}
                  stiffness={180}
                  damping={22}
                  width="100%"
                  height={440}
                  radius={20}
                  background="#050507"
                  color="#ffffff"
                  shadow={true}
                  shadowColor="#000000"
                  shadowOpacity={0.6}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
