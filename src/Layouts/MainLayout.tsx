import React, { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import JobView from "../views/JobView/JobView";

const MainLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const HeaderTitle = location.state?.title;

  return (
    <div className="flex w-full h-screen">
      <section className="max-w-[243px] h-screen bg-[#FCFCFD] flex flex-col ">
        <div className="flex flex-col justify-between w-full h-screen ">
          <nav className="flex flex-col justify-between w-full h-auto pt-8 gap-6">
            <header className="h-auto w-full px-4 justify-start">
              <img
                src="src/assets/icons/logo.png"
                className="w-[72px] h-[49px]"
                alt="logo"
              />
            </header>
            <div className="px-2 w-full h-auto gap-1 flex flex-col justify-start">
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\homeLogo.png"
                  alt="home"
                  className="w-[21.4px] h-[18.8px]"
                />
                <Link
                  to="/"
                  state={{ title: "Home" }}
                  className="text-sm font-medium text-[#344054] "
                >
                  Home
                </Link>
              </div>
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\registration.png"
                  className="w-[14.5px] h-[17.7px]"
                />
                <Link
                  to="/registrations"
                  state={{ title: "Registrations" }}
                  className="text-sm font-medium text-[#344054]"
                >
                  Registration
                </Link>
              </div>
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\leaves.png"
                  className="w-[17.5px] h-[14.5px]"
                />
                <Link
                  to="/leaves"
                  state={{ title: "Leaves" }}
                  className="text-sm font-medium text-[#344054]"
                >
                  Leaves
                </Link>
              </div>
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\employees.png"
                  className="w-[24px] h-[16px]"
                />
                <Link
                  to="/employees"
                  state={{ title: "Employees" }}
                  className="text-sm font-medium text-[#344054]"
                >
                  Employees
                </Link>
              </div>
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\jobs.png"
                  className="w-[21px] h-[19px]"
                />
                <Link
                  to="/jobs"
                  state={{ title: "Jobs" }}
                  className="text-sm font-medium text-[#344054]"
                >
                  Jobs
                </Link>
              </div>
              <div className="w-full h-auto py-2 px-3 gap-[12px] flex items-center">
                <img
                  src="src\assets\icons\recordings.png"
                  className="w-[19px] h-[19px]"
                />
                <Link
                  to="/recordings"
                  state={{ title: "Recordings" }}
                  className="text-sm font-medium text-[#344054]"
                >
                  Recordings
                </Link>
              </div>
            </div>
          </nav>
          <footer className="flex flex-col w-full h-auto gap-6 px-2 pb-8">
            <div className="w-full h-auto flex flex-col gap-2">
              <div className="py-2 px-3 flex gap-3 items-center bg-[#F9F5FF] rounded-md">
                <img
                  src="src\assets\icons\settings.png"
                  className="w-[16.6px] h-[16.6px]"
                />
                <Link
                  to="/settings"
                  state={{ title: "Settings" }}
                  className="text-sm font-medium text-[#6941C6] "
                >
                  Settings
                </Link>
              </div>
            </div>
            <hr className="w-[226px] h-[1px] bg-[#EAECF0]" />
            <div className="flex justify-between px-2 items-center w-full h-auto">
              <div className="flex gap-3 w-full h-auto items-center">
                <img
                  src="src\assets\images\girl.jpg"
                  className="w-[40px] h-[40px] rounded-full"
                />
                <div className="flex flex-col gap-1">
                  <span className="w-[103px] h-[20px] text-sm font-medium text-[#344054]">
                    Khaoula Lamine
                  </span>
                  <p className="w-[158px] text-[#667085] h-[20px] text-sm font-normal">
                    laminekhaoula@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </section>

<<<<<<< HEAD
      <section className="px-8 gap-6 w-full h-auto py-8 ">
        <div className="text-3xl font-medium text-[#101828] mb-10  ">
          {HeaderTitle}
        </div>
        <div className="flex flex-col w-full h-auto gap-6 ">{children}</div>
      </section>
=======
      {/* Main Content */}
      <div className=" flex flex-col w-full h-screen pt-8 pb-12 gap-8">
        {/* Fixed Header */}
        <header className="w-full h-auto px-8">
          <h1 className="text-3xl font-medium text-[#101828]">{HeaderTitle}</h1>
        </header>

        {/* Page Content */}
        <main className="flex flex-col flex-grow px-8">{children}</main>
      </div>
>>>>>>> layout
    </div>
  );
};

export default MainLayout;
