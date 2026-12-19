import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSearch from "./components/HeroSearch";
import CategoryFilters from "./components/CategoryFilters";
import CreatorSlider from "./components/CreatorSlider";
import TrustedStats from "./components/TrustedStats";
import About from "./components/About";
import GetInTouch from "./components/GetInTouch";
import OurCreators from "./components/OurCreators";

function App() {
  const [bookedCreator, setBookedCreator] = useState(null);

  const scrollToSection = (sectionId, blockPosition = "start") => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: blockPosition,
      });
    }
  };

  const handleBookCreator = (creator) => {
    setBookedCreator(creator);

    setTimeout(() => {
      scrollToSection("brand-form", "center");
    }, 100);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white flex flex-col">
      

      {/* Section 1: Hero + Auto-Sliding Creators */}
      <section className="px-3 sm:px-5 lg:px-6 pb-5 flex flex-col">
        <div className="relative bg-[#2c2c2c] rounded-3xl overflow-hidden shadow-lg flex flex-col justify-between">
          {/* Contained Ambient Glows (never push viewport width) */}
          <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 sm:w-[420px] h-44 bg-[#ff4d79]/15 blur-3xl rounded-full" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 w-56 h-56 bg-purple-500/10 blur-3xl rounded-full" />

          <div className="relative z-10 pt-1">
            <HeroSearch />
            <CategoryFilters />
          </div>

          <div className="relative z-10">
            <CreatorSlider onBookCreator={handleBookCreator} />
          </div>
        </div>
      </section>

      {/* Section 2: Trusted Stats Bento Grid */}
      <TrustedStats />

      {/* Section 3: About iLIV (id="about") */}
      <About />

      {/* Section 4: Get in Touch (Creators & Brands Forms) */}
      <GetInTouch
        bookedCreator={bookedCreator}
        onClearBookedCreator={() => setBookedCreator(null)}
      />

    </div>
  );
}

export default App;
