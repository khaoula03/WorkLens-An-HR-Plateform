import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/icons/logo.png";
import { navItems } from "../../Constants";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [DrawerOpen, setDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setDrawerOpen(!DrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg ">
      <div className="container px-4 mx-auto relative lg:text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img className="h-10 w-10 mr-2" src={logo} alt="Logo" />
            <span className="text-xl tracking-tight font-Anton text-color-primary">
              WorkLens
            </span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12 font-medium text-base">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex justify-center flex gap-4 items-center">
            <Link
              to={"/signup"}
              className="py-2 px-3 border rounded-md hover:scale-105 duration-300"
            >
              Create Account
            </Link>
            <Link
              to={"/login"}
              className="py-2 px-3 rounded-md bg-gradient-to-r from-color-primary to-purple-500 text-white hover:scale-105 duration-300"
            >
              LogIn
            </Link>
          </div>
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {DrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {DrawerOpen && (
          <div className="fixed right-0 z-20 bg-white  w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul>
              {navItems.map((item, index) => (
                <li key={index} className="py-4 font-medium">
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
