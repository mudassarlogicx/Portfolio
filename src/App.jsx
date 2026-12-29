import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DevelopmentWork from "./components/DevelopmentWork";
import SocialMediaWork from "./components/SocialMediaWork";
import ExperienceSection from "./components/ExperienceSection";
import WhatIHelpShape from "./components/WhatIHelpShape";
import LetsConnect from "./components/LetsConnect";
import EducationSection from "./components/EducationSection";

import LoadingScreen from "./components/LoadingScreen";
import "./layout.css";


function App() {

  const [loading, setLoading] = useState(true);

  // Project selection and accordions change page height. Refresh pinned
  // sections when content settles so their original timelines stay aligned.
  useEffect(() => {
    let timer;
    let active = true;
    const scheduleRefresh = () => {
      if (!active) return;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    const observer = new ResizeObserver(scheduleRefresh);
    document.querySelectorAll(".dev-work, .exp-section").forEach(el => observer.observe(el));
    document.fonts?.ready.then(scheduleRefresh);
    return () => { active = false; observer.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <>
      
      {/* LOADING SCREEN */}
      {loading && (
        <LoadingScreen
          onComplete={() => setLoading(false)}
        />
      )}


      {/* YOUR PORTFOLIO */}
      <Navbar />

      <Hero />

      <DevelopmentWork />

      <ExperienceSection />

      <SocialMediaWork />

      <EducationSection />

      <WhatIHelpShape />

      <LetsConnect />

    </>
  );
}


export default App;