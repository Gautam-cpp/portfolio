"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Code, Terminal, Github } from "lucide-react";

const personalInfo = {
    email: "gautamprajapat2509@gmail.com",
    phone: "+91-9672076938",
    location: "Rajasthan, IN",
    social: {
        leetcode: "https://leetcode.com/gautam2258",
        gfg: "https://www.geeksforgeeks.org/profile/gautamprajpi28",
        github: "https://github.com/gautam-cpp",
    },
    stats: {
        leetcode: { dsa: "200", sql: "50" },
        gfg: { score: "1200", solved: "200" },
        github: { stars: "25", repos: "27" },
    },
};

export default function Contact() {
    const [stats, setStats] = useState(personalInfo.stats);

    useEffect(() => {
        const fetchGitHubStats = async () => {
            try {
                const userRes = await fetch(
                    `https://api.github.com/users/gautam-cpp`
                );
                if (!userRes.ok) throw new Error("Failed to fetch user data");
                const user = await userRes.json();

                const repoRes = await fetch(
                    `https://api.github.com/users/gautam-cpp/repos?per_page=100`
                );
                if (!repoRes.ok) throw new Error("Failed to fetch repos data");
                const repos = await repoRes.json();

                const totalStars = Array.isArray(repos)
                    ? repos.reduce((acc: number, r: { stargazers_count: number }) => acc + r.stargazers_count, 0)
                    : stats.github.stars;

                setStats((prev) => ({
                    ...prev,
                    github: {
                        ...prev.github,
                        repos: user.public_repos !== undefined ? String(user.public_repos) : prev.github.repos,
                        stars: String(totalStars),
                    },
                }));
            } catch (err) {
                console.error("GitHub stats fetch failed", err);
            }
        };

        fetchGitHubStats();
    }, []);

    return (
        <section id="contact" className="py-20 bg-background text-foreground overflow-hidden">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12 px-4"
            >
                <h2 className="text-3xl md:text-5xl font-bold">
                    Get in <span className="text-purple-600 dark:text-purple-500">Touch</span>
                </h2>
                <div className="mx-auto mt-3 h-1.5 w-20 bg-purple-600 dark:bg-purple-500 rounded-full" />
            </motion.div>

            <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
                        I'm currently looking for internships and new opportunities.
                        Whether you have a question or just want to say hi, feel free to
                        reach out.
                    </p>

                    <div className="space-y-6">
                        <ContactItem icon={<Mail className="h-5 w-5" />} value={personalInfo.email} href={`mailto:${personalInfo.email}`} />
                        <ContactItem icon={<Phone className="h-5 w-5" />} value={personalInfo.phone} href={`tel:${personalInfo.phone}`} />
                        <ContactItem icon={<MapPin className="h-5 w-5" />} value={personalInfo.location} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personalInfo.location)}`} />
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid sm:grid-cols-2 gap-6 w-full">
                    <StatCard
                        title="LeetCode"
                        href={personalInfo.social.leetcode}
                        delay={0.1}
                        stats={[
                            { value: `${stats.leetcode.dsa}+`, label: "DSA" },
                            { value: `${stats.leetcode.sql}+`, label: "SQL" },
                        ]}
                        icon={<Code className="h-8 w-8 text-yellow-500" />}
                        accentColor="text-yellow-500"
                        borderColor="hover:border-yellow-500/50"
                        bgColor="bg-yellow-500/10"
                    />

                    <StatCard
                        title="GeeksForGeeks"
                        href={personalInfo.social.gfg}
                        delay={0.2}
                        stats={[
                            { value: `${stats.gfg.score}+`, label: "Score" },
                            { value: `${stats.gfg.solved}+`, label: "Solved" },
                        ]}
                        icon={<Terminal className="h-8 w-8 text-green-500" />}
                        accentColor="text-green-500"
                        borderColor="hover:border-green-500/50"
                        bgColor="bg-green-500/10"
                    />

                    <StatCard
                        title="GitHub"
                        href={personalInfo.social.github}
                        delay={0.3}
                        stats={[
                            { value: `${stats.github.stars}+`, label: "Stars" },
                            { value: stats.github.repos, label: "Repos" },
                        ]}
                        icon={<Github className="h-8 w-8 text-neutral-900 dark:text-white" />}
                        accentColor="text-neutral-900 dark:text-white"
                        borderColor="hover:border-neutral-900/50 dark:hover:border-white/50"
                        bgColor="bg-neutral-900/10 dark:bg-white/10"
                        full
                    />
                </div>
            </div>
        </section>
    );
};

/* ================= Sub Components ================= */

const ContactItem = ({
    icon,
    value,
    href
}: {
    icon: React.ReactNode;
    value: string;
    href: string;
}) => (
    <a
        href={href}
        className="flex items-center gap-4 group hover:opacity-80 transition-opacity"
    >
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/20 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {icon}
        </div>
        <span className="text-neutral-600 dark:text-neutral-300 font-medium">{value}</span>
    </a>
);

const StatCard = ({
    title,
    href,
    stats,
    icon,
    delay,
    full,
    accentColor,
    borderColor,
    bgColor
}: {
    title: string;
    href: string;
    icon: React.ReactNode;
    stats: { value: string | number; label: string }[];
    delay: number;
    full?: boolean;
    accentColor: string;
    borderColor: string;
    bgColor: string;
}) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className={`relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1e1e1e] p-6 shadow-xl group transition-all duration-300 hover:scale-[1.02] ${borderColor} ${full ? "sm:col-span-2" : ""
            }`}
    >
        <div className="absolute right-4 top-4 opacity-10 group-hover:opacity-20 transition-opacity">
            {/* Large Background Icon */}
            <div className="scale-[3]">{icon}</div>
        </div>

        <div className="relative z-10 flex gap-4 items-center mb-6">
            <div className={`h-12 w-12 rounded-lg ${bgColor} flex items-center justify-center`}>
                {icon}
            </div>
            <div>
                <h3 className={`font-bold text-lg text-neutral-900 dark:text-white`}>{title}</h3>
            </div>
        </div>

        <div className="relative z-10 flex gap-8">
            {stats.map((s, i) => (
                <div key={i} className="flex flex-col">
                    <span className="text-2xl font-bold text-neutral-900 dark:text-white">{s.value}</span>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">{s.label}</span>
                </div>
            ))}
        </div>
    </motion.a>
);
