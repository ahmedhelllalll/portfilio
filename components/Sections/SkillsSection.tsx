"use client";

import { motion } from "framer-motion";
import { Code2, Server, Cloud, Database } from "lucide-react";

export default function SkillsSection() {
  const skills = [
    {
      title: "تطوير واجهات المستخدم",
      tech: "React, Angular, Next.js",
      icon: <Code2 className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "تطوير النظم الخلفية",
      tech: "Laravel, .NET, Node",
      icon: <Server className="w-8 h-8" />,
      color: "from-red-500 to-orange-400",
    },
    {
      title: "الاستضافة السحابية",
      tech: "AWS, Azure, Vercel",
      icon: <Cloud className="w-8 h-8" />,
      color: "from-[#00E5FF] to-blue-600",
    },
    {
      title: "قواعد البيانات",
      tech: "PostgreSQL, SQL Server, MongoDB",
      icon: <Database className="w-8 h-8" />,
      color: "from-emerald-500 to-teal-400",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-black text-white relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-right"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">المهارات التقنية</h2>
          <div className="h-1 w-24 bg-zinc-800 rounded-full mx-auto md:mr-0 md:ml-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="group relative bg-zinc-900 border border-white/5 rounded-3xl p-8 overflow-hidden cursor-pointer"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${skill.color}`}
              />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className={`p-4 rounded-2xl w-fit mb-6 bg-gradient-to-br ${skill.color} bg-opacity-10 shadow-[0_0_20px_rgba(0,0,0,0.2)]`}>
                  {skill.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
                <p className="text-zinc-400 font-sans mt-auto">{skill.tech}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
