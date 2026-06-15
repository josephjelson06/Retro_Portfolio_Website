'use client';

import React, { useState, useEffect, useRef } from 'react';

interface RetroPixelHoverAvatarProps {
  realSrc: string;
  pixelSrc: string;
  alt: string;
  className?: string;
  pixelColorBorder?: string;
}

export default function RetroPixelHoverAvatar({
  realSrc,
  pixelSrc,
  alt,
  className = '',
  pixelColorBorder = '#1e1b13',
}: RetroPixelHoverAvatarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // References to preloaded images
  const imgRealRef = useRef<HTMLImageElement | null>(null);
  const imgPixelRef = useRef<HTMLImageElement | null>(null);
  
  const [imagesLoaded, setImagesLoaded] = useState({ real: false, pixel: false });
  const progressRef = useRef(0); // 0 = real, 1 = pixel
  const targetProgressRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  // Cached scratch canvas to avoid garbage collection stutter in render loop
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const downsampleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Load and cache images
  useEffect(() => {
    let active = true;

    const imgReal = new Image();
    imgReal.crossOrigin = 'anonymous';
    imgReal.referrerPolicy = 'no-referrer';
    imgReal.src = realSrc;

    const imgPixel = new Image();
    imgPixel.crossOrigin = 'anonymous';
    imgPixel.referrerPolicy = 'no-referrer';
    imgPixel.src = pixelSrc;

    imgReal.onload = () => {
      if (active) {
        imgRealRef.current = imgReal;
        setImagesLoaded((prev) => ({ ...prev, real: true }));
      }
    };
    imgReal.onerror = () => {
      console.warn(`Failed to load real profile image: ${realSrc}`);
      if (active) {
        // Fallback: use pixel image if real fails
        imgRealRef.current = imgPixel;
        setImagesLoaded((prev) => ({ ...prev, real: true }));
      }
    };

    imgPixel.onload = () => {
      if (active) {
        imgPixelRef.current = imgPixel;
        setImagesLoaded((prev) => ({ ...prev, pixel: true }));
      }
    };
    imgPixel.onerror = () => {
      console.warn(`Failed to load pixel profile image: ${pixelSrc}`);
      if (active) {
        // Fallback: Use stable 8-bit trainer card alternate URL
        const stablePixelSrc = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3iNfWjTHYIxVMmI11RnO601-4uOMePNt1Yg6cSGkJp19cTmAbHd-Kk2JQxKNOUbsg8U3myQf9iZAzFka10khV1FX4z9Kqtgg4d0Du8Xz5_QSmZCv6kRuYQNmRywjX0_NWdwpqZXsDUMiJGIwnoUU73MNWlGSSf_hwAYfo2rLqP0ppfmQMhrdyrwQYEdGwWqlFKYaEX5PaS-8J73a4REP-BRL-B_ciT5X8vSa1231K9T8dj0ttJfrYBASQWSMQCobEAQYPGHe_UgM';
        if (pixelSrc !== stablePixelSrc) {
          imgPixel.src = stablePixelSrc;
        }
      }
    };

    return () => {
      active = false;
    };
  }, [realSrc, pixelSrc]);

  // Update animation targets
  useEffect(() => {
    targetProgressRef.current = isHovered ? 1 : 0;
  }, [isHovered]);

  // Continuous animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas dimensions
    const updateSize = () => {
      if (containerRef.current && canvas) {
        const rect = containerRef.current.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };
    updateSize();

    // Create scratch canvases if not already present
    if (!scratchCanvasRef.current) {
      scratchCanvasRef.current = document.createElement('canvas');
    }
    if (!downsampleCanvasRef.current) {
      downsampleCanvasRef.current = document.createElement('canvas');
    }

    const render = () => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      // Clear main canvas
      ctx.clearRect(0, 0, width, height);

      // Animate progress smoothly
      const currentProgress = progressRef.current;
      const targetProgress = targetProgressRef.current;
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) > 0.005) {
        progressRef.current += diff * 0.12; // Easing speed
      } else {
        progressRef.current = targetProgress;
      }

      const progress = progressRef.current;

      // Set up scratch canvas for blending
      const scratch = scratchCanvasRef.current;
      if (scratch) {
        scratch.width = width;
        scratch.height = height;
        const sCtx = scratch.getContext('2d');
        if (sCtx) {
          sCtx.clearRect(0, 0, width, height);

          // Draw Image A (Real)
          if (imgRealRef.current && imagesLoaded.real) {
            sCtx.globalAlpha = 1 - progress;
            sCtx.drawImage(imgRealRef.current, 0, 0, width, height);
          }

          // Draw Image B (Pixel)
          if (imgPixelRef.current && imagesLoaded.pixel) {
            sCtx.globalAlpha = progress;
            sCtx.drawImage(imgPixelRef.current, 0, 0, width, height);
          }
        }
      }

      // Calculate pixel size. It starts at 1, rises to ~24 at 0.5 progress, and goes back to 1.
      const maxPixelSize = 24;
      const pixelSize = 1 + Math.sin(progress * Math.PI) * (maxPixelSize - 1);

      if (pixelSize <= 1.2 || !scratch) {
        // Fallback or finished transition: draw the crisp blend
        if (scratch) {
          ctx.drawImage(scratch, 0, 0, width, height);
        }
      } else {
        // Calculate downscaled dimensions
        const scaledW = Math.max(1, Math.floor(width / pixelSize));
        const scaledH = Math.max(1, Math.floor(height / pixelSize));

        const downsample = downsampleCanvasRef.current;
        if (downsample) {
          downsample.width = scaledW;
          downsample.height = scaledH;
          const dCtx = downsample.getContext('2d');
          if (dCtx) {
            dCtx.clearRect(0, 0, scaledW, scaledH);
            // Draw downscaled
            dCtx.drawImage(scratch, 0, 0, width, height, 0, 0, scaledW, scaledH);

            // Upscale back with pixel truncation (imageSmoothingEnabled = false)
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(downsample, 0, 0, scaledW, scaledH, 0, 0, width, height);
          }
        }
      }

      // Continue queue
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    // Resize observer to handle layout dynamics
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [imagesLoaded]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden w-full h-full select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      style={{ imageRendering: 'pixelated' }}
    >
      {/* HTML Image backup in case canvas fails or hasn't loaded yet */}
      {(!imagesLoaded.real && !imagesLoaded.pixel) && (
        <img
          src={pixelSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover pixelated"
          referrerPolicy="no-referrer"
        />
      )}

      {/* Primary interactive transition canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
}
