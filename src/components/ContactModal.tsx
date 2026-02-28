"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

export const ContactModal = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 z-40 bg-obsidian text-pearl font-mono uppercase tracking-widest px-8 py-4 rounded-full mix-blend-difference hover:scale-105 transition-transform"
            >
                Начать проект
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-pearl/60 backdrop-blur-xl p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-white border border-ink/10 rounded-3xl p-8 md:p-16 shadow-2xl"
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-8 right-8 p-2 rounded-full hover:bg-alabaster transition-colors"
                            >
                                <X className="w-8 h-8" />
                            </button>

                            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-8">
                                Обсудим задачу?
                            </h2>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Ваше Имя"
                                        className="w-full bg-transparent border-b border-ink/20 py-4 text-xl font-mono focus:outline-none focus:border-ink transition-colors"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Telegram / Email"
                                        className="w-full bg-transparent border-b border-ink/20 py-4 text-xl font-mono focus:outline-none focus:border-ink transition-colors"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        placeholder="Кратко о проекте"
                                        rows={4}
                                        className="w-full bg-transparent border-b border-ink/20 py-4 text-xl font-mono focus:outline-none focus:border-ink transition-colors resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-obsidian text-pearl py-6 rounded-2xl font-mono uppercase tracking-widest text-lg hover:bg-ink transition-colors mt-8"
                                >
                                    Отправить
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
