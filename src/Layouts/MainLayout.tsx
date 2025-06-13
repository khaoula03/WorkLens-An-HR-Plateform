import React, { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/icons/logo.png";
import Home from "../assets/icons/homeLogo.png";
import regisrations from "../assets/icons/registration.png";
import leaves from "../assets/icons/leaves.png";
import employees from "../assets/icons/employees.png";
import jobs from "../assets/icons/jobs.png";
import recordings from "../assets/icons/recordings.png";
import settings from "../assets/icons/settings.png";
import avatar from "../assets/images/girl.jpg";
import { handleLogout } from "../api/logout";
import { useUserRole } from "../api/getUser";
import { Skeleton, Tooltip } from "antd";
import supabase from "../../supabaseClient";
import { GrLogout } from "react-icons/gr";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/getMe";

const MainLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const HeaderTitle = location.state?.title;
  const [userInfo, setUserInfo] = useState({ name: "", email: "", avatar: "" });
  const { data: currentUser, isMeLoading } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  });
  // Fetch user session info
  useEffect(() => {
    const storedUserInfo = localStorage.getItem("userInfo");
    if (storedUserInfo) {
      setUserInfo(JSON.parse(storedUserInfo));
    } else {
      const fetchUserInfo = async () => {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        const email = session?.user.email || "";
        let name =
          session?.user.user_metadata?.full_name ||
          session?.user.user_metadata?.name ||
          "";
        const { data: profile, error: profileErr } = await supabase
          .from("users")
          .select("name,avatar")
          .eq("id", session?.user.id)
          .single();
        if (!profileErr && profile?.name) name = profile.name;
        const avatar = profile?.avatar || "";
        const userData = { email, name, avatar };
        setUserInfo(userData);
        localStorage.setItem("userInfo", JSON.stringify(userData));
      };
      fetchUserInfo();
    }
  }, []);
  const isActive = (path: string) => location.pathname === path;
  const { role, loading } = useUserRole();
  if (loading) {
    return <Skeleton active />;
  }

  return (
    <div className="flex w-full h-screen">
      <section className="max-w-[243px] h-screen fixed top-0 left-0 bg-[#FCFCFD] flex flex-col ">
        <div className="flex flex-col justify-between w-full h-screen ">
          <nav className="flex flex-col justify-between w-full h-auto pt-8 gap-6">
            <header className="h-auto w-full px-4 justify-start">
              {currentUser ? (
                <img src={logo} className="w-[72px] h-[49px]" alt="logo" />
              ) : (
                <Link to={"/worklens"}>
                  <img src={logo} className="w-[72px] h-[49px]" alt="logo" />
                </Link>
              )}
            </header>

            <div className="px-2 w-full h-auto gap-1 flex flex-col justify-start">
              {(role === "employee" || role === "admin") && (
                <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                  <img
                    src={Home}
                    alt="home"
                    className="w-[21.4px] h-[18.8px]"
                  />
                  {role === "employee" && (
                    <Link
                      to="/home"
                      state={{ title: "Home" }}
                      className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                        isActive("/home")
                          ? "text-color-primary bg-[#F9F5FF]"
                          : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                      }`}
                    >
                      Home
                    </Link>
                  )}
                  {role === "admin" && (
                    <Link
                      to="/dashboard"
                      state={{ title: "Dashboard" }}
                      className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                        isActive("/dashboard")
                          ? "text-color-primary bg-[#F9F5FF]"
                          : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                      }`}
                    >
                      Dashboard
                    </Link>
                  )}
                </div>
              )}
              <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                <img
                  src={regisrations}
                  alt="registrations"
                  className="w-[21.4px] h-[18.8px]"
                />
                <Link
                  to="/registrations"
                  state={{ title: "Registrations" }}
                  className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                    isActive("/registrations")
                      ? "text-color-primary bg-[#F9F5FF]"
                      : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                  }`}
                >
                  Registrations
                </Link>
              </div>
              {role === "employee" ||
                (role === "admin" && (
                  <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                    <img src={leaves} className="w-[17.5px] h-[14.5px]" />
                    <Link
                      to="/leaves"
                      state={{ title: "Leaves" }}
                      className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                        isActive("/leaves")
                          ? "text-color-primary bg-[#F9F5FF]"
                          : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                      }`}
                    >
                      Leaves
                    </Link>
                  </div>
                ))}
              {role === "admin" && (
                <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                  <img src={employees} className="w-[24px] h-[16px]" />
                  <Link
                    to="/employees"
                    state={{ title: "Employees" }}
                    className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                      isActive("/employees")
                        ? "text-color-primary bg-[#F9F5FF]"
                        : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                    }`}
                  >
                    Employees
                  </Link>
                </div>
              )}
              <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                <img src={jobs} className="w-[21px] h-[19px]" />
                <Link
                  to="/jobs"
                  state={{ title: "Jobs" }}
                  className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                    isActive("/jobs")
                      ? "text-color-primary bg-[#F9F5FF]"
                      : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                  }`}
                >
                  Jobs
                </Link>
              </div>
              {role === "admin" && (
                <div className="w-full h-auto px-3 gap-[12px] flex items-center">
                  <img src={recordings} className="w-[19px] h-[19px]" />
                  <Link
                    to="/recordings"
                    state={{ title: "Recordings" }}
                    className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                      isActive("/recordings")
                        ? "text-color-primary bg-[#F9F5FF]"
                        : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                    }`}
                  >
                    Recordings
                  </Link>
                </div>
              )}
            </div>
          </nav>
          <footer className="flex flex-col w-full h-auto gap-2 px-2 pb-8">
            <div className="w-full h-auto flex flex-col gap-2">
              <div className="py-2 px-3 flex gap-3 items-center  rounded-md">
                <img src={settings} className="w-[16.6px] h-[16.6px]" />
                <Link
                  to="/settings"
                  state={{ title: "Settings" }}
                  className={`transition-colors duration-300 ease-in-out p-2 rounded-lg font-semibold ${
                    isActive("/settings")
                      ? "text-color-primary bg-[#F9F5FF]"
                      : "text-[#667085] hover:text-color-primary hover:bg-[#F9F5FF]"
                  }`}
                >
                  Settings
                </Link>
              </div>
            </div>
            <hr className="w-[226px] h-[1px] bg-[#EAECF0]" />
            <div className="flex justify-between px-2 items-center w-full h-auto">
              <div className="flex gap-3 w-full h-auto items-center">
                <img
                  src={userInfo.avatar || avatar}
                  className="w-[40px] h-[40px] rounded-full"
                />
                <div className="flex flex-col gap-2">
                  <div className="flex just items-center gap-10">
                    {" "}
                    <Link
                      to={`/employee/${currentUser?.id}`}
                      className="text-sm font-medium text-[#344054] truncate whitespace-nowrap max-w-[200px] flex items-center gap-1 hover:text-color-primary transition"
                    >
                      {userInfo.name?.split(/\s+/).join(" ")}
                      {role === "admin" && (
                        <Tooltip title="This is a verified Admin">
                          <span>✅</span>
                        </Tooltip>
                      )}
                    </Link>
                    <div className="flex justify-end items-start">
                      <button type="button" onClick={handleLogout}>
                        <GrLogout />
                      </button>
                    </div>
                  </div>
                  <p className="w-[158px] truncate text-[#667085] h-[20px] text-sm font-normal">
                    {userInfo.email}
                  </p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </section>

      {/* Main Section */}
      <div className=" flex flex-col w-full h-screen pt-8 pb-12 gap-8 ml-[243px]">
        {/* Header */}
        <header className="w-full h-[38px] items-center px-8 py-3 fixed mb-[38px] bg-white top-0 left-[243px]">
          <h1 className="text-3xl font-medium text-[#101828] bg-white ">
            {HeaderTitle}
          </h1>
        </header>
        {/* Page Content */}
        <main className="flex flex-col flex-grow px-8">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
