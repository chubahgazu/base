"use client";

import { motion } from "framer-motion";

export const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-pearl">
            {/* Abstract Background Blur */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] bg-alabaster rounded-full blur-[120px] mix-blend-multiply"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        rotate: [0, -90, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute -bottom-1/4 -left-1/4 w-[60vw] h-[60vw] bg-[#e5e5e5] rounded-full blur-[100px] mix-blend-multiply"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center px-4 mix-blend-difference text-pearl">
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="text-[12vw] leading-none font-bold uppercase tracking-tighter text-center max-w-[90vw]"
                    >
                        Идея →<br />Продакшен
                    </motion.h1>
                </div>

                <div className="overflow-hidden mt-6">
                    <motion.p
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                        className="text-xl md:text-2xl font-mono uppercase tracking-widest text-[#a3a3a3]"
                    >
                        За 5 дней. Не месяц.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};
