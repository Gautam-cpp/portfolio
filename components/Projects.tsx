import Image from "next/image";
import { GithubIcon, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "ClipSync",
    description: "A real-time clipboard and file sharing application.",
    features: [
      "Room-based clipboard and text sharing",
      "Real-time sync using WebSockets",
      "Cross-device collaboration",
      "Instant updates without refresh",
    ],
    techStack: ["Next.js", "WebSockets", "Redis", "Express.js"],
    links: {
      github: "https://github.com/gautam-cpp/clipSync",
      live: "https://www.clipsyncc.me/",
    },
    image: "/project-1.png",
  },
  {
    title: "VibeVault",
    description: "A real-time music collaboration platform with live voting and shared queues.",
    features: [
      "Live collaborative streaming (20+ concurrent users)",
      "Real-time voting system for track selection",
      "Shared queue and playlist synchronization",
    ],
    techStack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    links: {
      github: "https://github.com/Gautam-cpp/vibevault",
      live: "https://vibevault-flame.vercel.app/",
    },
    image: "/project-2.png",
  },
  {
    title: "VendorConnect",
    description:
      "AI-powered agricultural B2B marketplace",
    features: [
      "Vendor and wholesaler management",
      "Order tracking and status updates",
      "AI-powered vendor discovery & bidding",
    ],
    techStack: ["React.js", "Firebase", "Gen AI", "Tailwind CSS"],
    special: "TuteDude Hackathon Winner",
    links: {
      github: "https://github.com/Gautam-cpp/vendorGPT",
      live: "https://vendorconnectt.netlify.app/",
    },
    image: "/project-4.png",
  }

]

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col justify-center items-center text-neutral-900 dark:text-neutral-100 py-10 sm:py-16">
      {/* Section Heading */}
      <h4
        className="text-[15px] text-center text-neutral-500 dark:text-neutral-400 font-medium"
        style={{ clipPath: "inset(0%)", opacity: 1 }}
      >
        EXPLORE MY CREATIONS
      </h4>

      <h2
        className="text-3xl md:text-5xl font-semibold pt-2 pb-1 mb-6 md:mb-10 text-neutral-900 dark:text-neutral-100 animated-text-gradient"
        style={{ opacity: 1, transform: "none" }}
      >
        Projects
      </h2>

      <div className="w-full max-w-5xl px-4 md:px-8" style={{ opacity: 1, transform: "none" }}>
        {PROJECTS.map((project, index) => (
          <div
            key={index}
            className=" flex flex-row-reverse max-lg:flex-col-reverse max-lg:pb-4 bg-white dark:bg-neutral-900 gap-4 my-4 shadow-md rounded-2xl overflow-hidden transition sticky border border-neutral-200 dark:border-neutral-600"
            style={{ top: `calc(72px + ${index * 40}px)` }} // Stacking effect logic
          >
            {/* Project Image */}
            <div className="relative flex-1 overflow-visible ">
              <div className="lg:absolute lg:top-20 lg:right-[-55%] w-full h-48 sm:h-80 md:h-96 lg:w-[167%] lg:h-[22rem] cursor-pointer">
                <Image
                  width={1000}
                  height={1000}
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="transform transition-transform duration-1000 lg:hover:translate-x-[-320px] lg:hover:translate-y-[-65px] rounded-2xl"
                />
              </div>
            </div>

            {/* Project Info */}
            <div className=" flex flex-1 flex-col p-4 md:p-8 h-auto min-h-fit lg:h-96 peer-hover:blur-sm transition-all duration-500">
              <h3 className="text-xl md:text-3xl border-b border-neutral-200 dark:border-neutral-600 pb-2 font-semibold">
                {project.title}
              </h3>

              <p className="mt-2 text-neutral-600 dark:text-neutral-300">
                {project.description}
              </p>

              <ul className="mt-2 space-y-1">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-neutral-600 dark:text-neutral-400">
                    - {feature}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1 mt-4">
                {project.techStack.map((tech, idx) => (
                  <Tag key={idx} name={tech} />
                ))}
              </div>

              {/* Special */}
              <div className="flex flex-wrap gap-1 mt-4 ">
                {project.special && (
                  <span className="flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-600 text-black bg-violet-200">
                    {project.special}
                  </span>
                )}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-5">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl flex justify-center items-center gap-2 text-sm border border-neutral-200 dark:border-neutral-600 shadow-md hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white transition-transform duration-6 ease-out hover:scale-105 hover:-translate-y-0.5"
                >
                  GitHub <GithubIcon className="h-4 w-4 fill-neutral-900 dark:fill-white" />
                </a>

                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl flex justify-center items-center gap-2 text-sm border border-neutral-200 dark:border-neutral-600 shadow-md hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white transition-transform duration-6 ease-out hover:scale-105 hover:-translate-y-0.5"
                >
                  Live Site <ExternalLink className="h-4 w-4 " />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const Tag = ({ name }: { name: string }) => {
  return (
    <span className="flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-600 text-neutral-600 dark:text-neutral-300">
      {name}
    </span>
  );
};

