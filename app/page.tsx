import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
// import { Navbar } from "@/components/navbar";
import Image from "next/image";
import { Menu } from "@/components/ui/navbar-menu";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
     <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <Navbar className="top-2"/>
      {/* <Navbar /> */}
    </div>
  );
}
