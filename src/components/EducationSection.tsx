import React, { useMemo } from 'react';
import TechText from './TechText';
import Lanyard from './Lanyard';

interface EducationCardSpec {
  badge: string;
  institution: string;
  subtitle: string;
  metaLeft: string;
  metaRight: string;
  highlight: string;
  backTitle: string;
  backLines: string[];
}

const EDUCATION_CARDS: EducationCardSpec[] = [
  {
    badge: 'UNDERGRADUATE',
    institution: 'Sri Ramakrishna Institute of Technology',
    subtitle: 'B.E. Computer Science & Engineering',
    metaLeft: '2025 – 2029',
    metaRight: 'Coimbatore, TN',
    highlight: 'Class of 2029',
    backTitle: 'SRIT • B.E. CSE',
    backLines: [
      'Expected Graduation: May 2029',
      'Location: Coimbatore, Tamil Nadu',
      'Focus: AI Systems, Full-Stack Web,',
      'Algorithms & Embedded IoT',
    ],
  },
  {
    badge: 'CLASS 12 • HSC',
    institution: 'Saratha Mat Hr Sec School',
    subtitle: 'Higher Secondary Certificate',
    metaLeft: 'State Board',
    metaRight: 'Tamil Nadu',
    highlight: '80%',
    backTitle: 'CLASS 12 (HSC)',
    backLines: [
      'Saratha Mat Hr Sec School',
      'Board: State Board',
      'Score: 80%',
      'Higher Secondary Education',
    ],
  },
  {
    badge: 'CLASS 10 • SSLC',
    institution: 'RK Sree Rangammal Kalvi Nilayam',
    subtitle: 'Secondary School Leaving Certificate',
    metaLeft: 'State Board',
    metaRight: 'Tamil Nadu',
    highlight: '76.2%',
    backTitle: 'CLASS 10 (SSLC)',
    backLines: [
      'RK Sree Rangammal Kalvi Nilayam',
      'Board: State Board',
      'Score: 76.2%',
      'Secondary Education',
    ],
  },
];

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function renderCardFront(spec: EducationCardSpec): string {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Pure black card background
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, w, h);

  // Subtle monochrome top/bottom vignette
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(255,255,255,0.05)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.00)');
  grad.addColorStop(1, 'rgba(255,255,255,0.03)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Inner subtle border frame
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  // Badge pill
  ctx.font = '600 36px "Google Sans", "Geist Sans", sans-serif';
  const badgeText = spec.badge;
  const badgeW = ctx.measureText(badgeText).width + 72;
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fillRect(72, 220, badgeW, 74);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 220, badgeW, 74);
  ctx.fillStyle = '#f4f4f5';
  ctx.fillText(badgeText, 108, 270);

  // Institution name (wrapped cleanly)
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 76px "Google Sans", "Geist Sans", sans-serif';
  const afterTitleY = wrapText(ctx, spec.institution, 72, 400, w - 144, 92);

  // Subtitle / Degree
  ctx.fillStyle = '#e4e4e7';
  ctx.font = '500 48px "Google Sans", "Geist Sans", sans-serif';
  wrapText(ctx, spec.subtitle, 72, afterTitleY + 26, w - 144, 64);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 1020);
  ctx.lineTo(w - 72, 1020);
  ctx.stroke();

  // Bottom highlight / score
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 96px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText(spec.highlight, 72, 1165);

  // Bottom metadata
  ctx.fillStyle = '#d4d4d8';
  ctx.font = '500 40px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText(`${spec.metaLeft}  •  ${spec.metaRight}`, 72, 1260);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 32px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText('SAISRIRAM S  •  CLICK OR DRAG', 72, 1360);

  return canvas.toDataURL('image/png');
}

function renderCardBack(spec: EducationCardSpec): string {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#09090c';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 36px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText('ACADEMIC RECORD', 72, 250);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 68px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText(spec.backTitle, 72, 350);

  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 410);
  ctx.lineTo(w - 72, 410);
  ctx.stroke();

  ctx.fillStyle = '#f4f4f5';
  ctx.font = '500 46px "Google Sans", "Geist Sans", sans-serif';
  let y = 505;
  spec.backLines.forEach((line) => {
    y = wrapText(ctx, line, 72, y, w - 144, 68) + 22;
  });

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 32px "Google Sans", "Geist Sans", sans-serif';
  ctx.fillText('CLICK TO FLIP BACK', 72, 1360);

  return canvas.toDataURL('image/png');
}

export const EducationSection: React.FC = () => {
  const cardTextures = useMemo(() => {
    if (typeof document === 'undefined') return [];
    return EDUCATION_CARDS.map((spec) => ({
      spec,
      front: renderCardFront(spec),
      back: renderCardBack(spec),
    }));
  }, []);

  return (
    <section
      id="education"
      aria-label="Education"
      className="relative py-20 px-4 sm:px-6 lg:px-8 z-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-6">
          <div className="h-[52px] sm:h-[60px] w-full max-w-md mb-2">
            <TechText
              text="Education"
              valign="center"
              align="left"
              fontWeight={700}
              fontSize={44}
              reveal="letter"
              intro="assemble"
              introDuration={0.9}
              fontFamily="'Google Sans', 'Geist Sans', sans-serif"
              letterSpacing={-0.02}
              color="#ffffff"
              sweep={false}
              guides={false}
              selection={false}
              labels={false}
              draggable={false}
              marginX={0}
              marginY={0}
            />
          </div>
          <p className="font-google-sans text-zinc-400 text-sm sm:text-base max-w-2xl">
            Drag or click any credential badge to swing and flip.
          </p>
        </div>

        {/* 3 Independent Unbounded 3D Physics Lanyard Cards */}
        <div
          className="relative w-full h-[540px] mt-4"
          data-lanyard-stage="true"
        >
          {cardTextures.map(({ spec, front, back }, idx) => {
            const anchorPos = idx === 0 ? 'left' : idx === 1 ? 'center' : 'right';
            return (
              <div
                key={spec.badge}
                aria-label={`${spec.institution} — ${spec.subtitle} (${spec.highlight})`}
                className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none"
                style={{ top: '0px', bottom: '-240px', zIndex: idx + 1 }}
              >
                <Lanyard
                  frontImage={front}
                  backImage={back}
                  imageFit="cover"
                  cardColor="#050507"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.3}
                  size={0.4}
                  anchor={anchorPos}
                  strapLength={0.38}
                  strapColor="#111111"
                  strapWidth={0.65}
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.5}
                  interactive
                  intro
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
