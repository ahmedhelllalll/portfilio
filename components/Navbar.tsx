"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);
    
    // Create audio instance
    audioRef.current = new Audio("/music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0; // Start at 0 for fade in

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Try to autoplay on mount
    const playAttempt = audioRef.current.play();
    if (playAttempt !== undefined) {
      playAttempt
        .then(() => {
          setIsPlaying(true);
          fadeInAudio();
        })
        .catch(error => {
          console.log("Autoplay was prevented by the browser. User interaction required.", error);
        });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const fadeInAudio = () => {
    if (!audioRef.current) return;
    let vol = 0;
    const interval = setInterval(() => {
      if (vol < 0.3) {
        vol += 0.05;
        if (audioRef.current) audioRef.current.volume = Math.min(vol, 0.3);
      } else {
        clearInterval(interval);
      }
    }, 100);
  };

  const fadeOutAudio = () => {
    if (!audioRef.current) return;
    let vol = audioRef.current.volume;
    const interval = setInterval(() => {
      if (vol > 0.05) {
        vol -= 0.05;
        if (audioRef.current) audioRef.current.volume = Math.max(vol, 0);
      } else {
        if (audioRef.current) {
          audioRef.current.volume = 0;
          audioRef.current.pause();
        }
        clearInterval(interval);
      }
    }, 100);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      fadeOutAudio();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        fadeInAudio();
        setIsPlaying(true);
      }).catch(e => console.error("Playback failed:", e));
    }
  };

  if (!mounted) return null;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-4 w-[90%] md:w-[60%] lg:max-w-3xl rounded-3xl transition-all duration-500 border border-white/10 ${
        scrolled 
          ? "bg-black/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]" 
          : "bg-black/10 backdrop-blur-md"
      }`}
    >
      <Link href="/" className="group flex items-center gap-2 outline-none rounded-lg focus-visible:ring-2 focus-visible:ring-[#00E5FF]">
        <span className="text-2xl font-black tracking-tight text-white bg-clip-text text-transparent bg-[var(--hero-gradient)] relative font-sans">
          Helal
          <span className="absolute -inset-1 bg-[var(--hero-gradient)] opacity-0 blur pb-1 transition duration-500 group-hover:opacity-30 rounded-lg"></span>
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <Link 
          href="#contact" 
          className="hidden md:inline-flex px-5 py-2 rounded-full bg-white text-black font-bold tracking-wide hover:bg-[#00E5FF] hover:text-black hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all duration-300 text-sm font-sans"
        >
          تواصل معي
        </Link>
        <button
          onClick={toggleMusic}
          onMouseEnter={(e) => e.currentTarget.classList.add("pulse-active")}
          onMouseLeave={(e) => e.currentTarget.classList.remove("pulse-active")}
          className="relative flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black/50 backdrop-blur-sm text-[#00E5FF] transition-colors hover:border-[#00E5FF]/50 outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
        >
          {isPlaying && (
            <span className="absolute inset-0 rounded-full bg-[#00E5FF]/20 animate-ping opacity-75" />
          )}
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.div
                key="pause"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Pause className="w-4 h-4 fill-current" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="pr-[1px]" // optical alignment for RTL
              >
                <Play className="w-4 h-4 fill-current" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.nav>
  );
}
