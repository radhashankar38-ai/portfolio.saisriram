'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import BlurText from './BlurText';
import './ScrollExpand.css';

const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Draws an image onto a canvas with CSS object-fit: cover semantics. */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih || !cw || !ch) return;

  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) / 2;
  const dy = (ch - dh) / 2;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, dx, dy, dw, dh);
}

export interface ScrollExpandProps {
  src?: string;
  mediaType?: 'image' | 'video';
  poster?: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  /** How many viewport-heights of scroll travel drive the expansion (default 1.0) */
  scrollDistance?: number;
  /** Optional ordered list of frame URLs to scrub continuously after expansion completes */
  frames?: string[];
  /** How many viewport-heights of scroll travel drive the frame sequence (default 3.5) */
  scrubDistance?: number;
  /** Optional centered text displayed mid-way through the frame-scrubbing sequence */
  scrubText?: string;
  /** Optional centered text revealed at the end of the frame-scrubbing sequence */
  endText?: string;
  /** Optional element pinned to the bottom-right once fullscreen expansion completes */
  bottomRight?: ReactNode;
  /** Optional callback fired when fullscreen frame stage begins/ends */
  onFullscreenChange?: (isFullscreen: boolean) => void;
  /** Optional DOM id on the outer scroll-track */
  id?: string;
  smoothing?: number;
  overlayScrim?: number;
  /** If true, the component wraps itself in a sticky scroll-track container */
  useWindowScroll?: boolean;
  enabled?: boolean;
  children?: ReactNode;
}

export default function ScrollExpand({
  src,
  mediaType = 'image',
  poster,
  alt = '',
  title,
  scrollHint = 'Scroll to expand',
  startWidth = 27,
  startHeight = 32,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.0,
  frames,
  scrubDistance = 3.5,
  scrubText,
  endText,
  bottomRight,
  onFullscreenChange,
  id,
  smoothing = 0.08,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  children,
}: ScrollExpandProps) {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const scrubTextRef = useRef<HTMLDivElement>(null);
  const endTextRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  const [scrubTextActive, setScrubTextActive] = useState(false);
  const [endTextActive, setEndTextActive] = useState(false);
  const fullscreenRef = useRef(false);
  const onFullscreenChangeRef = useRef(onFullscreenChange);
  onFullscreenChangeRef.current = onFullscreenChange;

  const rafRef = useRef<number>(0);
  const expandProgressRef = useRef(0);
  const expandTargetRef = useRef(0);
  const scrubProgressRef = useRef(0);
  const scrubTargetRef = useRef(0);
  const footerOffsetRef = useRef(0);
  const footerOffsetTargetRef = useRef(0);

  const loadedFramesRef = useRef<(HTMLImageElement | null)[]>([]);
  const lastDrawnIndexRef = useRef<number>(-1);

  const hasFrames = Boolean(frames && frames.length > 0);
  const effectiveScrubDistance = hasFrames ? scrubDistance : 0;

  // Preload frame sequence images when provided
  useEffect(() => {
    if (!frames || frames.length === 0) {
      loadedFramesRef.current = [];
      lastDrawnIndexRef.current = -1;
      return;
    }

    let cancelled = false;
    const imgs: (HTMLImageElement | null)[] = new Array(frames.length).fill(null);
    loadedFramesRef.current = imgs;
    lastDrawnIndexRef.current = -1;

    frames.forEach((url, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        imgs[idx] = img;
        // Draw frame 0 eagerly or redraw if this is the currently active frame
        const currentIdx = Math.min(
          frames.length - 1,
          Math.round(scrubProgressRef.current * (frames.length - 1))
        );
        if (idx === currentIdx && canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            drawCoverImage(ctx, img, canvasRef.current.width, canvasRef.current.height);
            lastDrawnIndexRef.current = idx;
          }
        }
      };
      img.src = url;
    });

    return () => {
      cancelled = true;
    };
  }, [frames]);

  // Keep canvas backing resolution synced with container/viewport size
  useEffect(() => {
    if (!hasFrames) return;
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(window.innerWidth * dpr);
      const h = Math.round(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawnIndexRef.current = -1;
        const idx = Math.min(
          (frames?.length ?? 1) - 1,
          Math.round(scrubProgressRef.current * ((frames?.length ?? 1) - 1))
        );
        const img = loadedFramesRef.current[idx];
        const ctx = canvas.getContext('2d');
        if (ctx && img) {
          drawCoverImage(ctx, img, w, h);
          lastDrawnIndexRef.current = idx;
        }
      }
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [hasFrames, frames]);

  const applyProgress = useCallback(
    (p: number, scrubP: number) => {
      const w = startWidth + (100 - startWidth) * p;
      const h = startHeight + (100 - startHeight) * p;
      const r = startRadius + (endRadius - startRadius) * p;
      const scale = 1 + (mediaZoom - 1) * (1 - p);
      const scrim = overlayScrim * (1 - p);
      const titleOpacity = 1 - smoothstep(0, 0.35, p);
      const hintOpacity = 1 - smoothstep(0, 0.2, p);

      if (outerRef.current) {
        outerRef.current.style.width = `${w}vw`;
        outerRef.current.style.height = `${h}vh`;
        outerRef.current.style.borderRadius = `${r}px`;
      }
      if (innerRef.current) innerRef.current.style.borderRadius = `${r}px`;
      if (mediaRef.current) (mediaRef.current as HTMLElement).style.transform = `scale(${scale})`;
      if (overlayRef.current) overlayRef.current.style.background = `rgba(0,0,0,${scrim})`;
      if (titleRef.current) titleRef.current.style.opacity = String(titleOpacity);
      if (hintRef.current) hintRef.current.style.opacity = String(hintOpacity);

      if (scrubTextRef.current) {
        const active = scrubP >= 0.12 && scrubP <= 0.74;
        setScrubTextActive(prev => (prev === active ? prev : active));
        const fadeOut = 1 - smoothstep(0.60, 0.74, scrubP);
        scrubTextRef.current.style.opacity = active ? String(fadeOut) : '0';
      }

      if (endTextRef.current) {
        const active = scrubP >= 0.76;
        setEndTextActive(prev => (prev === active ? prev : active));
        endTextRef.current.style.opacity = active ? '1' : '0';
        // Smoothly glide from top (-120px) to center (0px) across scrubP 0.76..1.0,
        // then stay centered in the visible viewport area as footer enters from bottom.
        const glideT = smoothstep(0.76, 1.0, scrubP);
        const entryY = -120 * (1 - glideT);
        const footerCompY = footerOffsetRef.current * 0.55;
        endTextRef.current.style.transform = `translate(-50%, calc(-50% + ${(entryY + footerCompY).toFixed(2)}px))`;
      }

      if (bottomRightRef.current) {
        const enterOpacity = smoothstep(0.92, 1.0, p);
        const exitOpacity = 1 - smoothstep(0, 48, footerOffsetRef.current);
        const combined = enterOpacity * exitOpacity;
        bottomRightRef.current.style.opacity = String(combined);
        bottomRightRef.current.style.pointerEvents = combined > 0.5 ? 'auto' : 'none';
      }

      const isFs = p >= 0.95;
      if (isFs !== fullscreenRef.current) {
        fullscreenRef.current = isFs;
        onFullscreenChangeRef.current?.(isFs);
      }

      if (hasFrames && frames && canvasRef.current) {
        const showCanvas = scrubP > 0.001;
        canvasRef.current.style.opacity = showCanvas ? '1' : '0';

        if (showCanvas) {
          const total = frames.length;
          const idx = clamp(Math.round(scrubP * (total - 1)), 0, total - 1);
          if (idx !== lastDrawnIndexRef.current) {
            const img = loadedFramesRef.current[idx];
            if (img) {
              const ctx = canvasRef.current.getContext('2d');
              if (ctx) {
                drawCoverImage(ctx, img, canvasRef.current.width, canvasRef.current.height);
                lastDrawnIndexRef.current = idx;
              }
            }
          }
        }
      }
    },
    [startWidth, startHeight, startRadius, endRadius, mediaZoom, overlayScrim, hasFrames, frames]
  );

  const tick = useCallback(() => {
    const expandDiff = expandTargetRef.current - expandProgressRef.current;
    const scrubDiff = scrubTargetRef.current - scrubProgressRef.current;
    const footerDiff = footerOffsetTargetRef.current - footerOffsetRef.current;

    const expandMoving = Math.abs(expandDiff) > 0.0005;
    const scrubMoving = Math.abs(scrubDiff) > 0.0005;
    const footerMoving = Math.abs(footerDiff) > 0.25;

    if (expandMoving) {
      expandProgressRef.current += expandDiff * smoothing;
    } else {
      expandProgressRef.current = expandTargetRef.current;
    }

    if (scrubMoving) {
      scrubProgressRef.current += scrubDiff * smoothing;
    } else {
      scrubProgressRef.current = scrubTargetRef.current;
    }

    if (footerMoving) {
      footerOffsetRef.current += footerDiff * smoothing;
    } else {
      footerOffsetRef.current = footerOffsetTargetRef.current;
    }

    applyProgress(expandProgressRef.current, scrubProgressRef.current);

    if (expandMoving || scrubMoving || footerMoving) {
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [applyProgress, smoothing]);

  const scheduleUpdate = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    if (!enabled) return;

    if (useWindowScroll) {
      const handleWindowScroll = () => {
        const wrapper = scrollWrapperRef.current;
        if (!wrapper) return;
        const rect = wrapper.getBoundingClientRect();
        const viewH = window.innerHeight || 1;
        const scrolledPx = -rect.top;
        const expandPx = scrollDistance * viewH;
        const scrubPx = effectiveScrubDistance * viewH;

        expandTargetRef.current = clamp(scrolledPx / expandPx, 0, 1);
        scrubTargetRef.current =
          scrubPx > 0 ? clamp((scrolledPx - expandPx) / scrubPx, 0, 1) : 0;
        footerOffsetTargetRef.current = clamp(viewH - rect.bottom, 0, viewH * 0.5);

        scheduleUpdate();
      };

      window.addEventListener('scroll', handleWindowScroll, { passive: true });
      handleWindowScroll();
      return () => {
        window.removeEventListener('scroll', handleWindowScroll);
        cancelAnimationFrame(rafRef.current);
      };
    } else {
      const container = innerRef.current;
      if (!container) return;

      const handleScroll = () => {
        const scrollTop = container.scrollTop;
        const viewH = container.clientHeight || 1;
        const totalScroll = viewH * scrollDistance;
        expandTargetRef.current = clamp(scrollTop / totalScroll, 0, 1);
        scrubTargetRef.current = 0;
        scheduleUpdate();
      };

      container.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        container.removeEventListener('scroll', handleScroll);
        cancelAnimationFrame(rafRef.current);
      };
    }
  }, [enabled, useWindowScroll, scrollDistance, effectiveScrubDistance, scheduleUpdate]);

  useEffect(() => {
    applyProgress(0, 0);
  }, [applyProgress]);

  const outerStyle: CSSProperties = {
    width: `${startWidth}vw`,
    height: `${startHeight}vh`,
    borderRadius: `${startRadius}px`,
    overflow: 'hidden',
    position: 'relative',
    margin: '0 auto',
    transition: 'none',
  };

  const innerStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    overflow: useWindowScroll ? 'hidden' : 'auto',
    borderRadius: `${startRadius}px`,
    position: 'relative',
    scrollbarWidth: 'none',
  };

  const mediaStyle: CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${mediaZoom})`,
    transformOrigin: 'center center',
    willChange: 'transform',
  };

  const frame = (
    <div ref={outerRef} className="scroll-expand-outer" style={outerStyle}>
      <div ref={innerRef} className="scroll-expand-inner" style={innerStyle}>
        {src && mediaType === 'image' && (
          <img
            ref={mediaRef as React.RefObject<HTMLImageElement>}
            src={src}
            alt={alt}
            style={mediaStyle}
            draggable={false}
          />
        )}
        {src && mediaType === 'video' && (
          <video
            ref={mediaRef as React.RefObject<HTMLVideoElement>}
            src={src}
            poster={poster}
            autoPlay
            loop
            muted
            playsInline
            style={mediaStyle}
          />
        )}
        {hasFrames && (
          <canvas
            ref={canvasRef}
            className="scroll-expand-canvas"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}
        <div
          ref={overlayRef}
          className="scroll-expand-overlay"
          style={{ background: `rgba(0,0,0,${overlayScrim})` }}
        />
        {children && (
          <div className="scroll-expand-content">
            <div className="scroll-expand-children">{children}</div>
          </div>
        )}
      </div>
    </div>
  );

  if (useWindowScroll) {
    const wrapperHeight = `${(scrollDistance + effectiveScrubDistance + 1) * 100}vh`;
    return (
      <div
        id={id}
        ref={scrollWrapperRef}
        className="scroll-expand-track"
        style={{ height: wrapperHeight, position: 'relative', width: '100%' }}
      >
        <div
          className="scroll-expand-sticky"
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <div className="scroll-expand-stage">
            {frame}
            {title && (
              <div ref={titleRef} className="scroll-expand-title-outer">
                <BlurText
                  text={title}
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={140}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
              </div>
            )}
            {scrollHint && (
              <div ref={hintRef} className="scroll-expand-hint-outer">
                {scrollHint}
              </div>
            )}
            {scrubText && (
              <div ref={scrubTextRef} className="scroll-expand-scrub-text" style={{ opacity: 0 }}>
                {scrubTextActive && (
                  <BlurText
                    text={scrubText}
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="center"
                    trigger="load"
                    delay={120}
                    stepDuration={0.35}
                    blur={10}
                    distance={40}
                  />
                )}
              </div>
            )}
            {endText && (
              <div ref={endTextRef} className="scroll-expand-end-text" style={{ opacity: 0 }}>
                {endTextActive && (
                  <BlurText
                    text={endText}
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={80}
                    stepDuration={0.45}
                    blur={14}
                    distance={160}
                  />
                )}
              </div>
            )}
          </div>
          {bottomRight && (
            <div
              ref={bottomRightRef}
              style={{
                position: 'absolute',
                bottom: '24px',
                right: '24px',
                zIndex: 30,
                opacity: 0,
                pointerEvents: 'none',
                transition: 'opacity 0.25s ease-out',
              }}
            >
              {bottomRight}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="scroll-expand-wrapper">
      <div className="scroll-expand-stage">
        {frame}
        {title && (
          <div ref={titleRef} className="scroll-expand-title-outer">
            {title}
          </div>
        )}
        {scrollHint && (
          <div ref={hintRef} className="scroll-expand-hint-outer">
            {scrollHint}
          </div>
        )}
      </div>
    </div>
  );
}
