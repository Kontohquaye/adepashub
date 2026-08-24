"use client";

import AboutHero from "./AboutHero";
import AboutStory from "./AboutStory";
import AboutValues from "./AboutValues";
import AboutStats from "./AboutStats";
import AboutCTA from "./AboutCTA";

import type { Stat } from "@/lib/types/stat";
// import Navbar from "../Navbar";

interface Props {
  stats: Stat[];
}

export default function AboutPageClient({ stats }: Props) {
  return (
    <main>
      {/* <Navbar /> */}
      <AboutHero />
      <AboutStory />
      <AboutValues />
      {stats.length > 0 && <AboutStats stats={stats} />}
      <AboutCTA />
    </main>
  );
}
