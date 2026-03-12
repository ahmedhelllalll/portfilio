"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface HeroTextOverlaysProps {
  scrollYProgress: MotionValue<number>;
}

export default function HeroTextOverlays({ scrollYProgress }: HeroTextOverlaysProps) {
  // We break the scroll into 4 distinct phases/sequences
  // 1. Headline (Top Left): enters [0-0.1], visible [0.1-0.2], exits [0.2-0.25]
  const h1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.2, 0.25], [0, 1, 1, 0]);
  const h1Y = useTransform(scrollYProgress, [0, 0.05, 0.2, 0.25], [20, 0, 0, -20]);

  // 2. Subheadline (Top Right): enters [0.25-0.3], visible [0.3-0.45], exits [0.45-0.5]
  const h2Opacity = useTransform(scrollYProgress, [0.2, 0.25, 0.45, 0.5], [0, 1, 1, 0]);
  const h2Y = useTransform(scrollYProgress, [0.2, 0.25, 0.45, 0.5], [20, 0, 0, -20]);

  // 3. Microcopy (Bottom Left): enters [0.5-0.55], visible [0.55-0.7], exits [0.7-0.75]
  const pOpacity = useTransform(scrollYProgress, [0.45, 0.5, 0.7, 0.75], [0, 1, 1, 0]);
  const pY = useTransform(scrollYProgress, [0.45, 0.5, 0.7, 0.75], [20, 0, 0, -20]);

  // 4. Primary CTA (Bottom Right): enters [0.75-0.8], visible [0.8-1.0]
  const ctaOpacity = useTransform(scrollYProgress, [0.7, 0.75, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.7, 0.75, 1], [20, 0, 0]);

  // Parallax overlay
  const waveY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 md:p-16 lg:p-24 pt-32 pb-12">
      {/* Wave Parallax Overlay */}
      <motion.div 
        style={{ y: waveY }} 
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBvcGFjaXR5PSIwLjAyIj48cGF0aCBkPSJNMCA1MCBRIDI1IDMwIDUwIDUwIFQgMTAwIDUwIFQgMTUwIDUwIFQgMjAwIDUwIiBzdHJva2U9IiNGRkYiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-30 mix-blend-overlay w-full h-[200%]"
      />

      <div className="flex flex-col md:flex-row justify-between items-start gap-8 w-full">
        {/* Top Right: Headline (RTL: top right replaces top left conceptually) */}
        <motion.div 
          style={{ opacity: h1Opacity, y: h1Y }}
          className="max-w-xl pointer-events-auto"
        >
          <h1 className="text-5xl md:text-7xl font-[800] text-white leading-tight tracking-tight drop-shadow-2xl">
            هلال. <br />
            <span className="text-transparent bg-clip-text bg-[var(--hero-gradient)]">
             مرحباً بك في عالمي
            </span>
          </h1>
        </motion.div>

        {/* Top Left: Subheadline (RTL) */}
        <motion.div 
          style={{ opacity: h2Opacity, y: h2Y }}
          className="max-w-sm pointer-events-auto mt-4 md:mt-2 lg:mt-6 absolute left-6 md:left-16 lg:left-24"
        >
          <p className="text-xl md:text-2xl font-[600] text-zinc-200 leading-relaxed drop-shadow-lg">
            لست مهندس برمجيات<br />
            انا شريكك<br />
          للوصول لأقصى نجاحاتك
          </p>
        </motion.div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 w-full mt-auto">
        {/* Bottom Right: Microcopy (RTL) */}
        <motion.div 
          style={{ opacity: pOpacity, y: pY }}
          className="max-w-md pointer-events-auto absolute bottom-12 right-6 md:right-16 lg:right-24"
        >
          <p className="text-lg md:text-xl font-medium text-zinc-300 drop-shadow-md">
            اكتشف تقنيات لم تسمع هنا —<br />
            انطلق معي 
          </p>
        </motion.div>

        {/* Bottom Left: Primary CTA (RTL) */}
        <motion.div 
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="pointer-events-auto absolute bottom-12 left-6 md:left-16 lg:left-24"
        >
          <a 
            href="#about"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#00E5FF] text-black rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,229,255,0.3)]"
            aria-label="اكتشف الأنماط"
          >
            <span className="relative z-10 transition-transform group-hover:-translate-x-1">←</span>
            <span className="relative z-10">اكتشف المزيد</span>
            <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-full" />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
