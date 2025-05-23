import logo from "../../assets/icons/logo.png";
const FooterLandingPage = () => {
  return (
    <footer id="footer" className=" py-4 mt-40">
      <div className="flex gap-4 justify-between items-center w-full  px-auto mb-6">
        <div className="flex gap-2 items-center">
          <img
            src={logo}
            alt="logo"
            className="w-[80px] h-[65px] items-center flex"
          />
          <p className="text-2xl font-Anton text-color-primary">WorkLens</p>
        </div>

        <div className="flex flex-col gap-2 justify-end items-center">
          <h3 className="text-md font-Rometto text-color-primary">
            We're always happy to help !
          </h3>
          <h3 className="text-md font-sans font-medium text-color-primary">
            worklens@gmail.com
          </h3>
        </div>
      </div>
      <hr className="w-full h-[1px] bg-[#EAECF0] " />
      <div className="text-md font-sans font-medium flex justify-center items-center text-gray-700 mt-6">
        Copyright © 2025 worklens. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterLandingPage;
