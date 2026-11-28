import React, { useMemo, useState } from 'react';
import { GeistSans } from 'geist/font/sans';
import { Globe, LayoutGrid } from 'lucide-react';
import { Certificate } from '../types';
import { certificatesData } from '../data/certificates';
import InfiniteMenu, { InfiniteMenuItem } from './InfiniteMenu';
import LogoLoop, { LogoItem } from './LogoLoop';
import TechText from './TechText';
import GooeyNav, { GooeyNavItem } from './GooeyNav';

interface CredentialsGalleryProps {
  onSelectCertificate: (cert: Certificate) => void;
}

export const CredentialsGallery: React.FC<CredentialsGalleryProps> = ({ onSelectCertificate }) => {
  const [viewMode, setViewMode] = useState<'3d' | 'row'>('3d');

  const viewNavItems: GooeyNavItem[] = useMemo(
    () => [
      { label: '3D View', icon: <Globe className="w-3.5 h-3.5" /> },
      { label: 'Row View', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    ],
    []
  );

  const menuItems: InfiniteMenuItem[] = certificatesData.map((cert) => ({
    image: `/certificates/previews/${encodeURIComponent(cert.pdfFileName.replace(/\.pdf$/i, '.png'))}`,
    title: cert.title,
    description: `${cert.issuer}\n${cert.badgeText ? `• ${cert.badgeText}\n` : ''}Issued: ${cert.issueDate}`,
    link: cert.verificationUrl || cert.driveProofUrl
  }));

  const { rowOneItems, rowTwoItems, rowThreeItems } = useMemo(() => {
    const toLogoItem = (cert: Certificate): LogoItem => {
      const previewSrc = `/certificates/previews/${encodeURIComponent(
        cert.pdfFileName.replace(/\.pdf$/i, '.png')
      )}`;
      return {
        id: cert.id,
        title: cert.title,
        ariaLabel: cert.title,
        onClick: () => onSelectCertificate(cert),
        node: (
          <div className="h-[170px] sm:h-[185px] w-auto rounded-xl overflow-hidden border border-white/15 hover:border-white/40 bg-[#050507] transition-colors">
            <img
              src={previewSrc}
              alt={cert.title}
              loading="lazy"
              draggable={false}
              className="h-full w-auto max-w-none object-contain block"
            />
          </div>
        ),
      };
    };

    const third = Math.ceil(certificatesData.length / 3);
    return {
      rowOneItems: certificatesData.slice(0, third).map(toLogoItem),
      rowTwoItems: certificatesData.slice(third, third * 2).map(toLogoItem),
      rowThreeItems: certificatesData.slice(third * 2).map(toLogoItem),
    };
  }, [onSelectCertificate]);

  const handleItemClick = (_item: InfiniteMenuItem, index: number) => {
    const cert = certificatesData[index % certificatesData.length];
    if (cert) {
      onSelectCertificate(cert);
    }
  };

  return (
    <section id="credentials" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Section Header + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="text-left max-w-4xl">
            <h2
              className={`text-3xl sm:text-5xl font-bold text-white tracking-tight mb-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 ${GeistSans.className}`}
            >
              <span className="inline-block relative h-10 sm:h-14 w-[240px] sm:w-[320px] max-w-full">
                <TechText
                  text="Certificates"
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
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-google-sans max-w-2xl">
              Verified industry credentials, technical certifications, and engineering honors. Click any certificate to inspect.
            </p>
          </div>

          {/* 3D / Row View GooeyNav Toggle */}
          <div className="self-start md:self-auto shrink-0 font-google-sans">
            <GooeyNav
              items={viewNavItems}
              activeIndex={viewMode === '3d' ? 0 : 1}
              onChange={(idx) => setViewMode(idx === 0 ? '3d' : 'row')}
              theme="dark"
              size="sm"
              frame
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect
            />
          </div>
        </div>

        {viewMode === '3d' ? (
          <div style={{ height: 620, position: 'relative' }}>
            <InfiniteMenu
              items={menuItems}
              count={160}
              tileSize={0.52}
              roundness={0.22}
              zoom={1.5}
              pullBack={1}
              stretch={0}
              inertia={0.6}
              autoplay={4}
              grayscale
              dim={1}
              intro
              showInfo
              theme="dark"
              accentColor="#ffffff"
              onItemClick={handleItemClick}
            />
          </div>
        ) : (
          <div className="-space-y-12 py-2 relative">
            <LogoLoop
              logos={rowOneItems}
              speed={44}
              direction="left"
              logoHeight={185}
              gap={24}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutWidth={0.12}
              draggable
              ariaLabel="Certificates scrolling row 1"
            />

            <LogoLoop
              logos={rowTwoItems}
              speed={40}
              direction="right"
              logoHeight={185}
              gap={24}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutWidth={0.12}
              draggable
              ariaLabel="Certificates scrolling row 2"
            />

            <LogoLoop
              logos={rowThreeItems}
              speed={42}
              direction="left"
              logoHeight={185}
              gap={24}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutWidth={0.12}
              draggable
              ariaLabel="Certificates scrolling row 3"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default CredentialsGallery;
