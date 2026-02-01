"use client";

import { Navbar } from "@/components/navbar";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { Download, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const RESUME_URL = "https://d3dma4600uqkvn.cloudfront.net/uploads/webinars/screenshot-2026-01-31_18-00-06.png";

export default function ResumePage() {
    return (
        <div className="relative min-h-screen w-full bg-neutral-50 dark:bg-neutral-950 overflow-hidden text-neutral-900 dark:text-neutral-100 font-sans">
            <Navbar className="top-2" />
            <BackgroundRippleEffect />

            <main className="relative z-10 container mx-auto px-4 pt-32 pb-20 flex flex-col items-center">

                {/* Header Actions */}
                <div className="w-full max-w-4xl flex justify-between items-center mb-8">
                    <Link
                        href="/"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-neutral-200 dark:border-white/10 hover:bg-white/80 dark:hover:bg-black/40 transition-colors text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>

                    <a
                        href={"https://drive.google.com/file/d/16pRmnAVVwzrN4wlu3Y9ZZnv2rpB_09z2/view?usp=sharing"}
                        download="Gautam_Prajapat_Resume.png"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium hover:opacity-90 transition-opacity shadow-lg"
                    >
                        <Download className="w-4 h-4" />
                        Download PDF
                    </a>
                </div>

                {/* Resume Viewer */}
                <div className="relative w-full max-w-4xl bg-white shadow-2xl rounded-sm overflow-hidden border border-neutral-200 dark:border-neutral-800">
                    <div className="aspect-[1/1.414] w-full relative">
                        <Image
                            src={RESUME_URL}
                            alt="Gautam Prajapat Resume"
                            fill
                            className="object-contain"
                            priority
                            unoptimized
                        />
                    </div>
                </div>

            </main>
        </div>
    );
}
