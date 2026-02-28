"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
    {
        title: "Лендинги",
        desc: "Конверсионные одностраничники с анимациями Awwwards-уровня.",
    },
    {
        title: "Веб-Приложения",
        desc: "Сложные SaaS и порталы на React/Next.js.",
    },
    {
        title: "Автоматизации",
        desc: "Интеграция Telegram-ботов, CRM и AI-инструментов в ваш бизнес.",
    },
];

export const Services = () => {
    return (
        <section className="py-32 px-4 md:px-12 bg-obsidian text-pearl">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-20">
                    Экспертиза
                </h2>

                <div className="grid grid-cols-1 space-y-4">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative flex flex-col md:flex-row justify-between items-start md:items-center p-8 md:p-12 border border-ink hover:bg-ink transition-colors duration-500 rounded-2xl cursor-pointer overflow-hidden"
                        >
                            <div className="relative z-10 w-full md:w-1/2">
                                <h3 className="text-3xl md:text-5xl font-bold mb-4">{s.title}</h3>
                                <p className="font-mono text-[#a3a3a3] text-lg uppercase tracking-wider">{s.desc}</p>
                            </div>
                            <div className="relative z-10 mt-8 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                                <ArrowUpRight className="w-12 h-12" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
