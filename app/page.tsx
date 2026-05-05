import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
// import { Navbar } from "@/components/navbar";
import Image from "next/image";
import { Menu } from "@/components/ui/navbar-menu";
import { Navbar } from "@/components/navbar";
import Hero from "@/components/Hero";
import WorkExperience from "@/components/WorkExperience";
import { MyWorld } from "@/components/MyWorld";
import Projects from "@/components/Projects";
import { TracingBeam } from "@/components/ui/tracing-beam";
import Contact from "@/components/Contact";
import { BrandLogo } from "@/components/ui/brand-logo";

export default function Home() {
  return (
    <>
      <Navbar className="top-6 md:top-2" />
      <BrandLogo />
      <Hero />
      <MyWorld />
      <WorkExperience />
      <Projects />
      <Contact />
    </>
  );
}
