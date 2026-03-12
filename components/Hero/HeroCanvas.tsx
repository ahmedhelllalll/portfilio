"use client";

import { useRef, useEffect, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

interface HeroCanvasProps {
  scrollYProgress: MotionValue<number>;
}

export default function HeroCanvas({ scrollYProgress }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 186; // Verified total frames provided

  // Preload images
  useEffect(() => {
    let active = true;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const formattedNum = i.toString().padStart(3, "0");
      img.src = `/images/ezgif-frame-${formattedNum}.jpg`; // Fallback image if paths are broken

      img.onload = () => {
        if (!active) return;
        loadedCount++;
        loadedImages[i - 1] = img; // maintain order
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          drawFrame(loadedImages, 0);
        }
      };

      img.onerror = () => {
        if (!active) return;
        loadedCount++;
        loadedImages[i - 1] = img; // Proceed even if one fails
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          drawFrame(loadedImages, 0);
        }
      }
    }

    return () => { active = false; };
  }, []);

  // Frame index mapped smoothly from scroll 0 to 1
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  const drawFrame = (imgArray: HTMLImageElement[], index: number) => {
    if (!canvasRef.current || imgArray.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const img = imgArray[index];
    if (!img || !img.complete || img.naturalWidth === 0) return; // Skip broken images smoothly

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.scale(dpr, dpr);
    }

    // Object cover logic to avoid stretching
    const imgRatio = img.width / img.height;
    const canvasRatio = rect.width / rect.height;
    let drawWidth = rect.width;
    let drawHeight = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = drawWidth / imgRatio;
      offsetY = (rect.height - drawHeight) / 2;
    } else {
      drawWidth = drawHeight * imgRatio;
      offsetX = (rect.width - drawWidth) / 2;
    }

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latestVal) => {
    if (images.length === frameCount) {
      // Lerp frame cross-fading essentially handled by high framerate
      drawFrame(images, Math.floor(latestVal));
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (images.length === frameCount) {
        drawFrame(images, Math.floor(frameIndex.get()));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  return (
    <div className="fixed top-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Helal hybrid-electric catamaran cruising animation"
        className="w-full h-full object-cover"
      />
      {/* Decorative gradient overlays */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.65)_100%)] pointer-events-none" />
    </div>
  );
}
