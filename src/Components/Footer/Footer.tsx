import React from "react";

const Footer = () => {
  return (
    <footer className="flex w-full  items-center justify-between  mt-4">
      <p className="text-sm text-[#667085] font-normal">© SoftyEducation</p>
      <div className="flex space-x-1 inline-flex items-center">
        <img src="src/assets/icons/mail.png" className="w-[16px] h-[16px] " />
        <p className="text-sm text-[#667085] font-normal">
          help@SoftyEducation.com
        </p>
      </div>
    </footer>
  );
};

export default Footer;
