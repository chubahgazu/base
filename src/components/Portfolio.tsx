"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const projects = [
    { id: 1, title: "Agency", category: "Корпоративный Сайт", color: "bg-[#141414]", url: "https://agency-psi-indol.vercel.app", image: "/projects/agency.jpg" },
    { id: 2, title: "City Guide", category: "Городской Портал", color: "bg-[#1c1c1c]", url: "https://cityguide-88ej.vercel.app", image: "/projects/cityguide.jpg" },
    { id: 3, title: "Auto Dealer", category: "Автомобильный Дилер", color: "bg-[#242424]", url: "https://autodiller.vercel.app", image: "/projects/autodiller.jpg" },
    { id: 4, title: "Portfolio V1", category: "Личный Сайт", color: "bg-[#2a2a2a]", url: "https://portfolio-chi-two-95.vercel.app", image: "/projects/portfolio.jpg" },
];

export const Portfolio = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // To stabilize the scroll, we bind it to a spring to avoid harsh jumps, even with Lenis
    const physics = { damping: 20, mass: 0.1, stiffness: 50 };
    const springProgress = useSpring(scrollYProgress, physics);

    // use -75% since we have 4 items and want to shift 3 widths over. Adding w-max to container fixes bounding box
    const x = useTransform(springProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[200vh] bg-pearl">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="px-4 md:px-12 absolute top-20 left-0">
                    <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter">
                        Работы
                    </h2>
                </div>

                <motion.div style={{ x }} className="flex gap-8 px-4 md:px-32 mt-20 w-max will-change-transform">
                    {projects.map((project) => (
                        <a
                            key={project.id}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group relative h-[60vh] w-[80vw] md:w-[45vw] overflow-hidden rounded-3xl ${project.color} flex-shrink-0 cursor-pointer block`}
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                                placeholder="blur"
                                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                            <div className="absolute bottom-8 left-8 text-white z-10">
                                <p className="font-mono text-sm tracking-widest uppercase mb-2 text-[#e5e5e5]">
                                    {project.category}
                                </p>
                                <h3 className="text-4xl md:text-5xl font-bold uppercase transition-transform duration-500 group-hover:translate-x-2">
                                    {project.title}
                                </h3>
                            </div>
                        </a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
