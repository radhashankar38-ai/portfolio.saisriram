import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SlingButton from './SlingButton';
import { SocialGrid } from './SocialGrid';

const SECTIONS = [
  { label: 'Home', href: '#home' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: 'Who Am I', href: '#who-am-i' },
];

const LIVE_WEBSITES = [
  {
    name: 'NER Landslide',
    url: 'https://sihapplication-neon.vercel.app/',
  },
  {
    name: 'PJ Journal',
    url: 'https://pj-alpha-navy.vercel.app/',
  },
  {
    name: 'Cloud MS',
    url: 'https://cloud-based-management-system-t8su.vercel.app/',
  },
  {
    name: 'Do Something',
    url: 'https://do-something-plum.vercel.app/',
  },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#home') {
      scrollToTop();
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative py-3 px-4 sm:px-6 lg:px-8 z-10 border-t border-white/10 bg-[#050507]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Identity */}
        <div className="shrink-0">
          <p className="font-google-sans text-sm font-bold tracking-tight text-white leading-tight">
            SAISRIRAM S
          </p>
          <p className="font-google-sans text-[11px] text-zinc-500 leading-tight mt-0.5">
            Software Engineer • AI Systems
          </p>
        </div>

        {/* Single-row compact links */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-google-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Sections
            </span>
            {SECTIONS.map((sec) => (
              <a
                key={sec.href}
                href={sec.href}
                onClick={(e) => handleSectionClick(e, sec.href)}
                className="font-google-sans text-[11px] text-zinc-300 hover:text-white transition-colors"
              >
                {sec.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-google-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Sites
            </span>
            {LIVE_WEBSITES.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-google-sans text-[11px] text-zinc-300 hover:text-white transition-colors"
              >
                <span>{site.name}</span>
                <ArrowUpRight className="w-2.5 h-2.5 text-zinc-500" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Compact scaled SocialGrid + SlingButton */}
        <div className="flex items-center gap-3 self-end lg:self-center shrink-0">
          <div className="w-[88px] h-[88px] flex items-center justify-center">
            <div className="scale-[0.6] origin-center">
              <SocialGrid />
            </div>
          </div>
          <div className="-mt-4">
            <SlingButton
              onSend={scrollToTop}
              padColor="#f5f5f5"
              iconColor="#18181b"
              accentColor="#f5f5f5"
              wellColor="#27272a"
              bandColor="#52525b"
              size={30}
              strokeWidth={2}
              armAt={28}
              maxPull={85}
              launchSpeed={2600}
              recoil={0.2}
              flight={80}
              particles={10}
              spread={60}
              axis="any"
              tapSends
              disabled={false}
              ariaLabel="Scroll to top"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
