"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export const LayoutTextFlip = ({
  text = "Build Amazing",
  words = ["Landing Pages", "Component Blocks", "Page Sections", "3D Shaders"],
  duration = 3000,
}: {
  text: string;
  words: string[];
  duration?: number;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <motion.span
        layoutId="subtext"
        className="text-2xl font-bold text-neutral-600 dark:text-neutral-400 tracking-tight drop-shadow-lg"
      >
        {text}
      </motion.span>

      <motion.span
        className="relative h-14 w-28 rounded-full border border-neutral-200 dark:border-white/10 mx-2 flex items-center justify-center"
        initial="initial"
        whileHover="hover"
      >
        <motion.div
          variants={{
            hover: {
              rotate: [0, -5, 5, -5, 5, 0],
              transition: {
                duration: 1.0,
              }
            }
          }}
          className="h-full w-full overflow-hidden rounded-full"
        >
          <img
            src="/image.png"
            alt="Gautam Prajapat"
            className="h-full w-full object-cover"
          />

        
        </motion.div>

        

        <motion.span
          variants={{
            initial: { opacity: 0, x: 10, rotate: 0 },
            hover: {
              opacity: 1,
              x: -28,
              rotate: [0, 14, -8, 14, -4, 10, 0, 0],
              transition: {
                x: { duration: 0.2 },
                rotate: {
                  duration: 2,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: 0.5
                }
              }
            }
          }}
          className="absolute left-2 text-2xl pointer-events-none origin-bottom-right"
        >
          👋
        </motion.span>
      </motion.span>

      <motion.span
       
        className="text-2xl font-bold text-neutral-600 dark:text-neutral-400 tracking-tight drop-shadow-lg"
      >
        a
      </motion.span>


      <motion.span
        layout
        className="relative w-fit overflow-hidden rounded-md border border-transparent bg-white px-4 py-2 font-sans text-2xl text-neutral-600 tracking-tight text-black shadow-sm ring shadow-black/10 ring-black/10 drop-shadow-lg dark:bg-neutral-900 dark:text-white dark:shadow-sm dark:ring-1 dark:shadow-white/10 dark:ring-white/10 ml-2"
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={currentIndex}
            initial={{ y: -40, filter: "blur(10px)" }}
            animate={{
              y: 0,
              filter: "blur(0px)",
            }}
            exit={{ y: 50, filter: "blur(10px)", opacity: 0 }}
            transition={{
              duration: 0.5,
            }}
            className={cn("inline-block whitespace-nowrap")}
          >
            {words[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </>
  );
};
