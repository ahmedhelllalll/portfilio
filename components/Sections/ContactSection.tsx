"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Linkedin, Github } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-6 md:px-16 lg:px-24 bg-black text-white min-h-[80vh] flex flex-col items-center justify-center overflow-hidden z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#00E5FF,transparent_40%)] opacity-10 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center relative z-10"
      >
        <h2 className="text-5xl md:text-7xl font-black mb-8">جاهزون للبدء؟</h2>
        <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          دعنا نتعاون لتحويل أفكارك إلى حلول رقمية تنبض بالحياة، سواء كنت تحتاج إلى نظام كامل أو تطوير ميزة مخصصة.
        </p>

        <motion.a
          href="mailto:contact@helal.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-black rounded-full font-bold text-xl overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(0,229,255,0.4)] transition-all duration-300"
        >
          <span className="relative z-10">تواصل معي الآن</span>
          <ArrowLeft className="w-6 h-6 relative z-10 transition-transform group-hover:-translate-x-2" />
          <div className="absolute inset-0 bg-[#00E5FF] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-full" />
        </motion.a>

        <div className="mt-20 flex items-center justify-center gap-8">
          {[
            { icon: <Mail className="w-6 h-6" />, label: "Email" },
            { icon: <Linkedin className="w-6 h-6" />, label: "LinkedIn" },
            { icon: <Github className="w-6 h-6" />, label: "GitHub" },
          ].map((social, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ y: -5, color: "#00E5FF" }}
              className="text-zinc-500 hover:text-[#00E5FF] transition-colors p-4 rounded-full bg-zinc-900/50 border border-white/5 hover:border-[#00E5FF]/30"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
