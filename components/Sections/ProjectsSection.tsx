"use client";

import { motion } from "framer-motion";

export default function ProjectsSection() {
  const projects = [
    {
      id: "01",
      name: "Ontimescan",
      date: "2023",
      description: "نظام متكامل لإدارة وتحليل البيانات الطبية مع واجهة مستخدم متطورة وسريعة الاستجابة.",
      features: ["تحليل فوري", "لوحة تحكم تفاعلية", "تصدير تقارير"],
      tech: ["React", ".NET", "SQL Server"],
    },
    {
      id: "02",
      name: "Jawad Dental",
      date: "2022",
      description: "منصة رقمية لعيادات الأسنان توفر حجوزات إلكترونية ومتابعة خطط العلاج للمرضى.",
      features: ["حجوزات أونلاين", "ملف المريض الإلكتروني", "تنبيهات تلقائية"],
      tech: ["Laravel", "Vue.js", "MySQL"],
    },
    {
      id: "03",
      name: "Digitalena",
      date: "2024",
      description: "حلول سحابية مبتكرة لدعم التحول الرقمي للشركات الناشئة مع مراعاة أعلى معايير الأمان.",
      features: ["بنية تحتية مرنة", "أمان عالي", "تكامل مرن (API)"],
      tech: ["Next.js", "Node.js", "AWS"],
    },
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-24 bg-zinc-950 text-white relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-l from-white to-zinc-500 w-fit">المشروعات البارزة</h2>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
            مجموعة من المشاريع التي تعكس التزامي بتقديم أعلى معايير الجودة التقنية والبرمجية.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
            >
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-[#00E5FF] font-black text-2xl">{project.id}</span>
                  <h3 className="text-3xl md:text-4xl font-bold font-sans">{project.name}</h3>
                </div>
                
                <p className="text-lg text-zinc-300 leading-relaxed font-medium mb-8">
                  {project.description}
                </p>
                
                <div className="mb-8">
                  <h4 className="text-sm text-zinc-500 uppercase tracking-widest mb-4">المميزات الرئيسية</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map(f => (
                      <span key={f} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm">{f}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-zinc-500 uppercase tracking-widest mb-4 font-sans">Tech Stack</h4>
                  <div className="flex flex-wrap gap-4 text-zinc-400 font-sans font-medium">
                    {project.tech.join(" • ")}
                  </div>
                </div>
              </div>

              {/* Decorative Project Placeholder */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-800 to-black border border-white/5 group">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.8),transparent)] transition-opacity duration-500 group-hover:opacity-40" />
                  
                  {/* Abstract shapes referencing the tech */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 rounded-full border border-[#00E5FF]/30 transition-transform duration-700 ease-out group-hover:scale-110" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 rounded-full border border-[#00E5FF]/10 transition-transform duration-700 ease-out group-hover:scale-105" />
                  
                  <div className="absolute bottom-6 right-6 text-zinc-600 font-mono text-sm mix-blend-overlay">
                    {project.date} // {project.name.toUpperCase()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
