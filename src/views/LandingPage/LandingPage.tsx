import React from "react";
import Navbar from "../../Components/LandingPage/Navbar";
import HeroSection from "../../Components/LandingPage/HeroSection";
import Jobs from "../../Components/Jobs/Jobs";
import FooterLandingPage from "../../Components/FooterLandingPage/FooterLandingPage";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-30 px-6 pt-10 pb-1">
        <HeroSection />
        <Jobs />
        <FooterLandingPage />
      </div>
    </>
  );
};

export default LandingPage;
