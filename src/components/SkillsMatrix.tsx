import React, { useState, useMemo } from 'react';
import TechText from './TechText';
import { GeistSans } from 'geist/font/sans';
import LogoLoop, { LogoItem } from './LogoLoop';
import AccordionGallery, { AccordionGalleryItem } from './AccordionGallery';
import { techDetailsData, TechDetail } from '../data/techDetails';
import { TechDetailModal } from './TechDetailModal';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiSupabase,
  SiThreedotjs,
  SiOpencv,
  SiOnnx,
  SiGoogle,
  SiAnthropic,
  SiPostgresql,
  SiLeaflet,
  SiNodedotjs,
  SiCplusplus,
  SiEspressif,
  SiArduino,
  SiLinux,
  SiVite,
  SiScikitlearn
} from 'react-icons/si';

export const SkillsMatrix: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechDetail | null>(null);

  // Split all 20 technologies into 2 complementary streams
  const rowOneTech = useMemo(() => techDetailsData.filter((_, i) => i % 2 === 0), []);
  const rowTwoTech = useMemo(() => techDetailsData.filter((_, i) => i % 2 !== 0), []);

  // Convert to pure scrolling logos (only the raw icons, exactly matching the reference design)
  const toLogoItems = (items: TechDetail[]): LogoItem[] => {
    return items.map((t) => ({
      id: t.id,
      title: t.name,
      hoverColor: t.hoverColor,
      node: (
        <span
          className="inline-flex items-center justify-center text-4xl transition-all duration-300 cursor-pointer"
          title={t.name}
          aria-label={t.name}
        >
          {t.icon}
        </span>
      ),
      onClick: () => {
        setSelectedTech(t);
      }
    }));
  };

  const rowOneLogos = useMemo(() => toLogoItems(rowOneTech), [rowOneTech]);
  const rowTwoLogos = useMemo(() => toLogoItems(rowTwoTech), [rowTwoTech]);

  // Curate 5 flagship engineering domains for the AccordionGallery
  const galleryItems: AccordionGalleryItem[] = useMemo(
    () => [
      {
        image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&q=80&auto=format&fit=crop',
        label: 'AI & Multimodal Vision',
        tagline: 'Gemini API • OpenCV • ONNX • Anthropic MCP',
        category: 'AI & Vision',
        accentColor: '#00f0ff',
        logos: [
          <SiGoogle key="g" color="#4285f4" title="Gemini API" />,
          <SiAnthropic key="a" color="#d97706" title="Model Context Protocol" />,
          <SiOpencv key="cv" color="#5c3ee8" title="OpenCV" />,
          <SiOnnx key="on" color="#005ced" title="ONNX Runtime" />
        ],
        onClick: () => {
          const tech = techDetailsData.find((t) => t.id === 'gemini-api');
          if (tech) setSelectedTech(tech);
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&auto=format&fit=crop',
        label: 'Topographic GIS & Geo-AI',
        tagline: 'Leaflet GIS • PostGIS • SHAP Explainable ML • Telemetry',
        category: 'Languages & Systems',
        accentColor: '#38bdf8',
        logos: [
          <SiLeaflet key="l" color="#199900" title="Leaflet GIS" />,
          <SiPostgresql key="pg" color="#336791" title="PostgreSQL / PostGIS" />,
          <SiScikitlearn key="sk" color="#f97316" title="SHAP ML" />,
          <SiPython key="py" color="#3776ab" title="Python" />
        ],
        onClick: () => {
          const tech = techDetailsData.find((t) => t.id === 'leaflet');
          if (tech) setSelectedTech(tech);
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop',
        label: 'Full-Stack & Cloud Architecture',
        tagline: 'React 19 • Next.js • Supabase RLS • Node.js • Tailwind v4',
        category: 'Backend & Cloud',
        accentColor: '#34d399',
        logos: [
          <SiReact key="r" color="#61dafb" title="React 19" />,
          <SiNextdotjs key="n" color="#ffffff" title="Next.js" />,
          <SiSupabase key="s" color="#3ecf8e" title="Supabase RLS" />,
          <SiTailwindcss key="tw" color="#38bdf8" title="Tailwind CSS v4" />,
          <SiNodedotjs key="nd" color="#5fa04e" title="Node.js" />
        ],
        onClick: () => {
          const tech = techDetailsData.find((t) => t.id === 'react');
          if (tech) setSelectedTech(tech);
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&q=80&auto=format&fit=crop',
        label: '3D WebGL & Graphics Engines',
        tagline: 'Three.js • GLSL Shaders • 60 FPS Physics • Canvas',
        category: 'Frontend & 3D',
        accentColor: '#a855f7',
        logos: [
          <SiThreedotjs key="th" color="#ffffff" title="Three.js" />,
          <SiTypescript key="ts" color="#3178c6" title="TypeScript" />,
          <SiVite key="v" color="#646cff" title="Vite 6" />
        ],
        onClick: () => {
          const tech = techDetailsData.find((t) => t.id === 'threejs');
          if (tech) setSelectedTech(tech);
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop',
        label: 'Embedded Firmware & IoT',
        tagline: 'ESP32 • ATmega328P • Embedded C++ • UART/I2C • LoRaWAN',
        category: 'Embedded & IoT',
        accentColor: '#f43f5e',
        logos: [
          <SiEspressif key="es" color="#e7352f" title="ESP32" />,
          <SiCplusplus key="cp" color="#00599c" title="C / C++" />,
          <SiArduino key="ar" color="#00979d" title="Arduino UNO" />,
          <SiLinux key="lx" color="#fcc624" title="Linux & Shell" />
        ],
        onClick: () => {
          const tech = techDetailsData.find((t) => t.id === 'esp32-arduino');
          if (tech) setSelectedTech(tech);
        }
      }
    ],
    []
  );

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-left max-w-4xl mb-12">
          <h2
            className={`text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4 flex flex-wrap items-center gap-x-3.5 gap-y-1 ${GeistSans.className}`}
          >
            <span>Technical Stack &</span>
            <span className="inline-block relative h-10 sm:h-14 w-[250px] sm:w-[380px] max-w-full">
              <TechText
                text="Domain Mastery"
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

          {/* Interactive Hint */}
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-google-sans text-zinc-400">
            <span>Click any logo or domain panel for technical architecture breakdown</span>
          </div>
        </div>

        {/* 1. Pure Scrolling Logos (Raw brand logos only, seamlessly scrolling across the dark background) */}
        <div className="space-y-6 mb-20 relative">
          {/* Row 1: Leftward Scrolling Logos */}
          <LogoLoop
            logos={rowOneLogos}
            speed={50}
            direction="left"
            logoHeight={44}
            gap={56}
            pauseOnHover
            scaleOnHover
            labels="hover"
            fadeOut
            fadeOutWidth={0.15}
            draggable
            ariaLabel="Core frameworks scrolling logos"
          />

          {/* Row 2: Rightward Scrolling Logos */}
          <LogoLoop
            logos={rowTwoLogos}
            speed={44}
            direction="right"
            logoHeight={44}
            gap={56}
            pauseOnHover
            scaleOnHover
            labels="hover"
            fadeOut
            fadeOutWidth={0.15}
            draggable
            ariaLabel="Systems and cloud scrolling logos"
          />
        </div>

        {/* 2. Interactive AccordionGallery (Domain Mastery Pillars) */}
        <div className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-lg sm:text-xl font-bold font-google-sans text-white tracking-tight">
              Architectural Domains & Applied Specializations
            </h3>
          </div>

          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#00f0ff"
            overlayColor="#040711"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.65}
            ease="power3.out"
            parallax={0.55}
            tilt={9}
            stagger={0.06}
            height={460}
            gap={12}
            radius={20}
            orientation="horizontal"
          />
        </div>
      </div>

      {/* Interactive Detail Modal for deep progress & project application */}
      <TechDetailModal tech={selectedTech} onClose={() => setSelectedTech(null)} />
    </section>
  );
};

export default SkillsMatrix;
