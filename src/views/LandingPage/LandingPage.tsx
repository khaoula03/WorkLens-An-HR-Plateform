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
        <section
          id="us"
          className="flex flex-col items-center justify-center gap-6 mt-28"
        >
          <p className=" font-Rometto text-3xl"> About Us</p>{" "}
          <div className=" flex flex-col justify-center items-center gap-10">
            <div className="flex flex-col gap-2 items-center justify-center">
              <p className=" font-medium text-2xl text-color-primary">
                Our mission :{" "}
              </p>
              <div className="items-center justify-center max-w-[1000px] text-lg text-gray-500">
                At WorkLens, our mission is to simplify and humanize workforce
                management by combining smart technology with intuitive
                design—helping teams thrive and individuals grow.
              </div>
            </div>
            <div className="flex flex-col gap-2 items-center justify-center">
              <p
                id="story"
                className=" font-medium text-2xl text-color-primary"
              >
                Our Story :{" "}
              </p>
              <div className="items-center justify-center max-w-[1000px] text-lg text-gray-500">
                WorkLens was born out of a need for a better way to manage work.
                We saw teams juggling multiple disconnected tools for time
                tracking, leave requests, and job applications—and decided it
                was time for a change. So, we built WorkLens: a unified platform
                that streamlines workforce and talent management for both
                employers and employees.
              </div>
            </div>
            <div className="flex flex-col gap-2 items-center justify-center">
              <p className=" font-medium text-2xl text-color-primary">
                What We Offer :{" "}
              </p>
              <div className="items-center justify-center max-w-[1000px] text-lg text-gray-500">
                WorkLens brings everything you need into one simple, powerful
                platform:
                <br />
                <br />
                🥇 Smart time tracking and productivity insights .
                <br /> 🥇 Easy leave request management.
                <br /> 🥇 Real-time team visibility and analytics.
                <br /> 🥇 An internal job board to discover and apply for new
                roles.
              </div>
            </div>
            <div className="flex flex-col gap-2 items-center justify-center">
              <p className=" font-medium text-2xl text-color-primary">
                Who We Serve :{" "}
              </p>
              <div className="items-center justify-center max-w-[1000px] text-lg text-gray-500">
                WorkLens is designed for:
                <br />
                <br />
                🧑‍💻🧑‍💻 Teams who want better visibility and control.
                <br />
                👩‍💼 HR managers who need efficient tools. <br /> 🙋‍♂️ Job seekers
                looking for new opportunities within their organization or
                network.
              </div>
            </div>
            <div className="flex flex-col gap-2 items-center justify-center mt-10">
              <p className=" font-Rometto text-2xl text-color-primary">
                Why Choose WorkLens?{" "}
              </p>
              <div className="items-center justify-center max-w-[1000px] text-lg text-gray-500">
                Because managing people shouldn’t feel like managing chaos.
                WorkLens gives you the clarity, control, and confidence to run
                your team—and grow your career—with ease.
              </div>
            </div>
          </div>
        </section>

        <FooterLandingPage />
      </div>
    </>
  );
};

export default LandingPage;
