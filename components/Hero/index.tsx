"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import HeroCanvas from "./HeroCanvas";
import HeroTextOverlays from "./HeroTextOverlays";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-black">
      <HeroCanvas scrollYProgress={scrollYProgress} />
      <HeroTextOverlays scrollYProgress={scrollYProgress} />
    </section>
  );
}
