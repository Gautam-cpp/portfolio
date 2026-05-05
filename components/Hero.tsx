import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { ArrowRight, Copy } from "lucide-react";
import { LayoutTextFlip } from "./ui/layout-text-flip";

export default function Hero() {
    return (
        <div id="home" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden pt-24 md:pt-0">
            <BackgroundRippleEffect />

            <div className="z-10 flex flex-col items-center justify-center text-center px-4 mt-12 md:mt-20">
                {/* Upcoming Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-white/10 bg-white/50 dark:bg-white/5 py-1 px-3 text-sm text-neutral-600 dark:text-neutral-400 backdrop-blur-md mb-8 ring-1 ring-black/5 dark:ring-white/10 shadow-sm">
                    <span>Open to work</span>
                    <ArrowRight className="h-3 w-3 text-blue-800 dark:text-blue-500 rounded-full " />
                </div>

                {/* Main Heading */}
                <h1 className="max-w-4xl text-5xl md:text-7xl font-light tracking-tight text-neutral-900 dark:text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {/* I help founders turn ideas <br /> */}
                    Design.   
                   <span className="italic font-normal"> Code. </span>
                   Deploy.
                </h1>

                {/* Sub-headline with Avatar */}
                <div className="flex flex-col md:flex-row items-center gap-3 text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                    <LayoutTextFlip
                        text="Hello, I'm Gautam Prajapat"
                        words={["Full Stack Developer", "Traveler", "Photographer", "Freelancer"]}
                    />
                </div>

                <h6 className="max-w-4xl text-xl sm:text-2xl md:text-4xl font-light tracking-tight text-neutral-900 dark:text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {/* I help founders turn ideas <br /> */}
                    I turn ambitious ideas into seamless digital products.
                </h6>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                    <button className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 px-8 font-medium duration-300 dark:hover:bg-neutral-200">
                        <span className="mr-2">Let's Connect</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>

                </div>
            </div>
        </div>
    );
}
