"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  const values = [
    "ملكية المشاريع من هيكلة النظام إلى الإطلاق الكامل",
    "خلفية مهنية واسعة مع الوكالات والشركات الرائدة",
    "خبرة دولية في تطوير حلول الويب",
    "عقلية النمو والتطوير المستمر"
  ];

  return (
    <section id="about" className="relative py-32 px-6 md:px-16 lg:px-24 bg-zinc-950 text-white min-h-[90vh] flex items-center shadow-[0_-20px_50px_rgba(0,0,0,1)] z-20">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,#00E5FF,transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="text-[#00E5FF] font-bold tracking-wider text-sm uppercase">نبذة عني</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            مطور متكامل المستويات<br/> ومستشار تقني
          </h3>
          <div className="h-1 w-24 bg-[var(--hero-gradient)] rounded-full" />
          <p className="text-xl text-zinc-300 leading-relaxed font-medium mt-8 border-r-2 border-[#00E5FF]/50 pr-6">
            مطور Full Stack متمكن في Laravel, React و .NET | خبير في تخطيط الأنظمة والاستضافة السحابية | تقديم مشاريع ويب متكاملة من الصفر إلى النهاية.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-black/50 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
        >
          <h4 className="text-2xl font-bold mb-8">القيم والمنهجية:</h4>
          <ul className="space-y-6">
            {values.map((value, index) => (
              <motion.li key={index} variants={itemVariants} className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#00E5FF] shrink-0 mt-0.5" />
                <span className="text-lg text-zinc-300">{value}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
