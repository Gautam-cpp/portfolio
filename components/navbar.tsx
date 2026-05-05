"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { cn } from "@/lib/utils";

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"



export function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);
    const { setTheme, theme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <div
            className={cn("fixed top-4 md:top-10 left-16 right-2 md:inset-x-0 max-w-2xl mx-auto z-50", className)}
        >
            <Menu setActive={setActive}>
                <Link href="#home" className="text-xs sm:text-sm md:text-base cursor-pointer text-black hover:opacity-[0.9] dark:text-white">
                    Home
                </Link>
                <Link href="#about" className="text-xs sm:text-sm md:text-base cursor-pointer text-black hover:opacity-[0.9] dark:text-white">
                    About
                </Link>
                <Link href="#experience" className="text-xs sm:text-sm md:text-base cursor-pointer text-black hover:opacity-[0.9] dark:text-white">
                    Experience
                </Link>
                <Link href="#projects" className="text-xs sm:text-sm md:text-base cursor-pointer text-black hover:opacity-[0.9] dark:text-white">
                    Projects
                </Link>

                <MenuItem setActive={setActive} active={active} item="Resume">
                    <div className="  text-sm grid grid-cols-1 pl-2">
                        <ProductItem
                            title=""
                            href="/resume"
                            src="https://d3dma4600uqkvn.cloudfront.net/uploads/webinars/screenshot-2026-01-31_18-00-06.png"
                            description=""
                        />

                    </div>
                </MenuItem>

                {mounted && (
                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="relative inline-flex h-6 w-10 items-center rounded-full bg-input transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="sr-only">Toggle theme</span>
                        <span
                            className={`${theme === "dark" ? "translate-x-4 bg-background" : "translate-x-0 bg-background"
                                } pointer-events-none block h-5 w-5 rounded-full ring-0 shadow-lg transition-transform`}
                        >
                            {theme === "dark" ? (
                                <Moon className="h-3 w-3 absolute top-1 left-1 text-foreground" />
                            ) : (
                                <Sun className="h-3 w-3 absolute top-1 left-1 text-amber-500" />
                            )}
                        </span>
                    </button>
                )}
            </Menu>
        </div>
    );
}


