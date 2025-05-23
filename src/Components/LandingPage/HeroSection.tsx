import story from "../../assets/icons/video-square.png";
const HeroSection = () => {
  return (
    <section id="home" className="flex flex-col items-center mt-6 lg:mt-20 ">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-Rometto">
        One step closer to
        <br />
        <span className="bg-gradient-to-r from-color-primary to-purple-500 text-transparent bg-clip-text ">
          {" "}
          Your dream job
        </span>
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        Join our community today and let us help you discover the perfect job
        that matches your skills, passions, and goals. Sign up now to unlock
        personalized opportunities designed just for you — your next great
        career move is just a few clicks away
      </p>
      <div className="flex justify-center my-10">
        <>
          <button
            type="button"
            onClick={() => {
              window.location.href = "/signup";
            }}
            className="bg-gradient-to-r from-color-primary to-purple-500 px-4 mx-3 rounded-md text-white items-center w-auto h-auto hover:scale-105 duration-300"
          >
            <p className="font-semibold flex items-center">Get Started</p>
          </button>
        </>
        <>
          <a href="#story">
            <button
              type="button"
              className="bg-transparent  px-4 mx-3 rounded-md text-color-primary flex items-center gap-2 font-semibold hover:scale-105 duration-300"
            >
              <img src={story} className="w-[48px] h-[48px]" />
              Our Story
            </button>
          </a>
        </>
      </div>
      <div className="flex justify-center my-10 gap-6">
        <div className="flex flex-col gap-2 items-center">
          <p className="text-lg font-Rometto "> +20M</p>
          <p className="text-sm text-gray-600 font-medium"> Users</p>
        </div>
        <div className="flex flex-col gap-2 items-center">
          <p className="text-lg font-Rometto "> +500K</p>
          <p className="text-sm text-gray-600 font-medium"> Jobs</p>
        </div>
        <div className="flex flex-col gap-2 items-center">
          <p className="text-lg font-Rometto "> +100</p>
          <p className="text-sm text-gray-600 font-medium"> Partners</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
