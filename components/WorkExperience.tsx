import { Calendar, MapPin, Github, ExternalLink } from "lucide-react";

const WORK_EXPERIENCE = [
    {
        role: "Full-Stack Engineer(startup)",
        company: "WebiBook",
        period: "2026 - Present",
        location: "Remote",
        description: [
            "Contributed to an AI-powered live-learning discovery platform",
            "Designed scalable data models for webinars, bookings, tagging, and curated collections using PostgreSQL.",
            "Built server-rendered pages with optimized data fetching for performance.",
            "Developed admin dashboards and implemented authentication with role-based access using NextAuth.",
        ],
        techStack: [
            "Next.js",
            "React",
            "Prisma",
            "PostgreSQL",
            "NextAuth",
            "Redis",

        ],
        links: {
            github: "#",
            live: "#",
        },
    }
    ,
    {
        role: "Web Development Intern",
        company: "Calyirex Technology",
        period: "Jun 2025 - Jul 2025",
        location: "Hyderabad, India",
        description: [
            "Built an AI-powered WhatsApp chat analyzer using NLP for sentiment analysis, interaction patterns, and conversation insights.",
            "Implemented semantic search with vector embeddings and PostgreSQL full-text search for contextual message discovery.",
            "Processed 10,000+ messages per upload with optimized bulk pipelines and participant-level analytics.",
        ],
        techStack: [
            "FastAPI",
            "PostgreSQL",
            "Python",
            "NLP",
            "Vector Embeddings",
            "Docker",
        ],
        links: {
            github: "#",
            live: "#",
        },
    }

];

export default function WorkExperience() {
    return (
        <section id="experience" className="flex flex-col justify-center items-center py-10 sm:py-20">
            {/* Section Heading */}
            <h4
                className="text-[15px] text-center text-neutral-500 dark:text-neutral-400 font-medium tracking-widest uppercase mb-2"
                style={{ clipPath: "inset(0%)", opacity: 1 }}
            >
                Career Path
            </h4>

            <h2
                className="text-3xl md:text-5xl font-semibold mb-10 text-neutral-900 dark:text-neutral-100 animated-text-gradient text-center"
            >
                Work Experience
            </h2>

            <div className="relative w-full max-w-4xl px-4">
                {/* Vertical Timeline Line */}
                <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[2px] bg-neutral-200 dark:bg-neutral-800 rounded-full" />

                <div className="space-y-12">
                    {WORK_EXPERIENCE.map((job, index) => (
                        <div key={index} className="relative flex gap-8">

                            {/* Timeline Dot */}
                            <div className="absolute left-[5px] md:left-[9px] top-0 z-10">
                                <div className="h-4 w-4 bg-white dark:bg-neutral-950 rounded-full border-2 border-blue-600 shadow-sm" />
                            </div>

                            {/* Content Card */}
                            <div className="flex-1 pl-8 md:pl-12">
                                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow relative z-0">

                                    {/* Header: Role & Company */}
                                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                                        <div>
                                            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100">
                                                {job.role}
                                            </h3>
                                            <p className="text-sm sm:text-base text-blue-600 dark:text-blue-400 font-medium">
                                                {job.company}
                                            </p>
                                        </div>

                                        <div className="flex flex-col items-start sm:items-end text-xs text-neutral-500 dark:text-neutral-400 gap-1 mt-1 sm:mt-0">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="h-3.5 w-3.5" />
                                                <span>{job.period}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <MapPin className="h-3.5 w-3.5" />
                                                <span>{job.location}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description List */}
                                    <ul className="mb-6 space-y-2">
                                        {job.description.map((item, idx) => (
                                            <li key={idx} className="flex gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                                <span className="text-blue-600 dark:text-blue-500 mt-1.5 text-[10px]">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {job.techStack.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2.5 py-1 text-xs font-medium rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3">
                                        <a
                                            href={job.links.github}
                                            className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors text-neutral-700 dark:text-neutral-300"
                                            aria-label="View Github"
                                        >
                                            <Github className="h-4 w-4" />
                                        </a>
                                        <a
                                            href={job.links.live}
                                            className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors text-neutral-700 dark:text-neutral-300"
                                            aria-label="View Live Project"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                        </a>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
