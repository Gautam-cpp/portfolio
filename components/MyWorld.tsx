"use client";
import React, { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { Github, Instagram, Linkedin, Youtube, Globe } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

export function MyWorld() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        let phi = 0;
        if (!canvasRef.current) return;

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: 600 * 2,
            height: 600 * 2,
            phi: 0,
            theta: 0,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.1, 0.8, 1],
            glowColor: [1, 1, 1],
            markers: [
                { location: [28.2887, 74.9665], size: 0.1 } // Rajasthan
            ],
            onRender: (state) => {
                state.phi = phi;
                phi += 0.01;
            },
        });

        return () => {
            globe.destroy();
        };
    }, []);

    return (
        <section id="about" className="relative w-full pb-10 text-neutral-900 dark:text-white transition-colors overflow-hidden">
            <div className="container relative z-10 mx-auto px-4 max-w-7xl">
                <div className="flex items-center justify-center gap-2 mb-10">
                    <Globe className="w-6 h-6 text-purple-600 dark:text-purple-500" />
                    <h2 className="text-3xl font-bold">My <span className="text-purple-600 dark:text-purple-500">World</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-20">
                    {/* Card 1: Profile */}
                    <div className="relative group overflow-hidden rounded-3xl bg-amber-400 h-[400px] md:h-[450px] flex items-center justify-center shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent pointer-events-none" />

                        <div className="relative z-10 transform transition-transform duration-500 group-hover:scale-105">
                            <div className="relative w-48 h-48 rounded-full border-4 border-white overflow-hidden shadow-2xl mx-auto mb-6">
                                <Image
                                    src="/image.png"
                                    alt="Profile"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative elements to match the "sticker" look in the design if possible, 
                     but simplified for now */}
                        </div>
                    </div>

                    {/* Card 2: Globe */}
                    <div className="relative overflow-hidden rounded-3xl bg-black border border-neutral-200 dark:border-white/10 h-[400px] md:h-[450px] flex flex-col items-center justify-center p-6 shadow-xl">
                        <div className="absolute top-8 left-8 z-10 flex flex-col">
                            <div className="flex items-center gap-2 text-blue-400 mb-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                <span className="text-xs font-semibold tracking-wider uppercase text-blue-400">Rajasthan, India</span>
                            </div>
                            <div className="text-xs text-neutral-500 font-mono">UTC+05:30</div>
                        </div>

                        <canvas
                            ref={canvasRef}
                            style={{ width: 600, height: 600, maxWidth: "100%", aspectRatio: 1 }}
                            className="absolute inset-0 m-auto opacity-90 bg-white dark:bg-black"
                        />

                        <div className="absolute bottom-8 text-xs text-gray-800 dark:text-gray-200 font-mono">
                            {mounted && new Date().toLocaleTimeString('en-US', { weekday: 'long', hour12: false })} IST
                        </div>
                    </div>

                    {/* Card 3: Socials */}
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 to-rose-400 h-[400px] md:h-[450px] flex flex-col items-center justify-center p-8 shadow-xl">
                        <h3 className="text-2xl font-bold text-white mb-10">Find Me Here</h3>
                        <div className="grid grid-cols-2 gap-6 w-full max-w-[280px]">
                            <SocialLink href="https://github.com/gautam-cpp" icon={<Github className="w-8 h-8" />} />
                            {/* <SocialLink href="https://instagram.com/gautamcpp" icon={<Instagram className="w-8 h-8" />} /> */}
                            <SocialLink href="https://linkedin.com/in/gautam11-cpp" icon={<Linkedin className="w-8 h-8" />} />
                            {/* <SocialLink href="https://youtube.com/@gautamcpp" icon={<Youtube className="w-8 h-8" />} /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center aspect-square rounded-2xl bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 text-white shadow-lg border border-white/20 hover:scale-110"
        >
            {icon}
        </a>
    )
}
