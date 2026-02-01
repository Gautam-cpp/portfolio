"use client";
import React from "react";
import { motion } from "motion/react";
import Link from "next/link";

export const BrandLogo = () => {
    return (
        <motion.div
            className="fixed top-6 left-2 md:top-2 md:left-10 z-[100] cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <Link href="#home">
                <motion.div
                    className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-neutral-900/5 dark:bg-white/10 backdrop-blur-md border border-neutral-200/50 dark:border-white/20 shadow-xl overflow-hidden group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {/* Magnetic/Glow effect background */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

                    <span
                        className="relative z-10 text-xl md:text-2xl font-black text-neutral-800 dark:text-white tracking-tighter italic"
                        style={{ fontFamily: 'var(--font-playfair)' }}
                    >
                        GP<span className="text-blue-500">.</span>
                    </span>
                </motion.div>
            </Link>
        </motion.div>
    );
};
