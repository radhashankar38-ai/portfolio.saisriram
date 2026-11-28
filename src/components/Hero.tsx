import React, { useCallback, useState } from 'react';
import TechText from './TechText';
import BlurText from './BlurText';

interface HeroProps {
  onExploreProjects?: () => void;
  onOpenContact?: () => void;
  onOpenTerminal?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [saiBounds, setSaiBounds] = useState<{ left: number; width: number; top: number } | null>(null);

  const handleTechTextLayout = useCallback(
    (info: { glyphBounds: Array<{ char: string; x1: number; y1: number; x2: number; y2: number }> }) => {
      if (info.glyphBounds.length < 3) return;
      const sBox = info.glyphBounds[0];
      const aBox = info.glyphBounds[1];
      const iBox = info.glyphBounds[2];
      const left = Math.round(sBox.x1);
      const width = Math.round(iBox.x2 - sBox.x1);
      const top = Math.round(Math.min(sBox.y1, aBox.y1, iBox.y1));

      setSaiBounds((prev) => {
        if (prev && prev.left === left && prev.width === width && prev.top === top) return prev;
        return { left, width, top };
      });
    },
    []
  );

  return (
    <section
      id="home"
      aria-label="Hero — Saisriram S"
      className="relative min-h-[calc(100vh-5rem)] h-[calc(100vh-5rem)] w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end z-10 pointer-events-none overflow-hidden"
    >
      <h1 className="sr-only">Saisriram S — Software Engineer, AI Systems, Alpha Prime Developers</h1>
      <div className="relative w-full h-full max-w-7xl mx-auto pointer-events-auto">
        <div className="relative w-full h-full">
          {/* PORTFOLIO label aligned pixel-for-pixel to "SAI" in SAISRIRAM S */}
          {saiBounds && (
            <div
              className="absolute z-20 pointer-events-none"
              style={{
                left: `${saiBounds.left + 7}px`,
                width: `${saiBounds.width}px`,
                top: `${saiBounds.top - 30}px`,
              }}
            >
              <BlurText
                text="PORTFOLIO"
                effect="blur"
                animateBy="letters"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={60}
                stepDuration={0.35}
                blur={10}
                distance={30}
                className="w-full justify-between font-google-sans text-[18px] sm:text-[20px] font-bold text-white uppercase leading-none"
              />
            </div>
          )}
          <TechText
            text="SAISRIRAM S"
            valign="bottom"
            align="left"
            fontWeight={700}
            fontSize={130}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="assemble"
            introDuration={0.9}
            clickKick
            guides={false}
            fontFamily="'Geist Sans', -apple-system, sans-serif"
            letterSpacing={-0.03}
            accentColor="#00f0ff"
            color="#ffffff"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection={false}
            labels={false}
            draggable
            sweep={false}
            bleed={400}
            marginX={0}
            onLayout={handleTechTextLayout}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
