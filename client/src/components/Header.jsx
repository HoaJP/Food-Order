import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { assets } from "../assets/data";
const Header = () => {
  const [menuOpend, setMenuOpened] = useState(false);
  const toggleMenu = () => {
    setMenuOpened((prev) => !prev);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 py-3">
      {/* container */}
      <div className="max-padd-container flexBetween">
        {/* logo */}
        <div className="flex flex-1">
          <Link to={"/"} className="flex items-end">
            <img src={assets.logoImg} alt="logoImg" className="h-12" />
            <div>
              <span className="hidden sm:block font-extrabold text-3xl relative top-1 left-1">
                Foodie
              </span>
              <span className="hidden sm:block font-extrabold text-xs relative left-1.5 tracking-[10px] uppercase text-solid">
                Hofa
              </span>
            </div>
          </Link>
        </div>
        {/* navbar */}
        <div className="flex flex-1">
          <Navbar
            setMenuOpened={setMenuOpened}
            containerStyles={`${
              menuOpend
                ? "flex items-start flex-col gap-y-8 fixed top-16 right-6 p-5 bg-white shadow-md w-52 ring-1 ring-slate-900/5 z-50"
                : "hidden lg:flex gap-x-5 xl:gap-x-1 medium-15 p-1"
            }`}
          />
        </div>
        {/* button & profile */}
        <div className="flex flex-1 items-center sm:justify-end gap-x-4 sm:gap-x-8">
          {/* menu toggle */}
          <div className="relative lg:hidden w-7 h-6">
            <img
              onClick={toggleMenu}
              src={assets.menu}
              alt="menu"
              className={`absolute inset-0 lg:hidden cursor-pointer transition-opacity duration-700 ${
                menuOpend ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              onClick={toggleMenu}
              src={assets.menuClose}
              alt="menuClose"
              className={`absolute inset-0 lg:hidden cursor-pointer transition-opacity duration-700 ${
                menuOpend ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* cart */}
          <div className="relative cursor-pointer">
            <img
              src={assets.cartAdded}
              alt="cart"
              className="min-w-11 bg-white rounded-full p-2"
            />
            <label className="absolute bottom-10 right-1 text-xs font-bold bg:solid text-white bg-solid flexCenter rounded-full w-9">
              0
            </label>
          </div>
          {/* user profile  */}
          <button className="btn-solid flexCenter rounded-full gap-2">
            Login
            <img src={assets.user} alt="user" className="invert w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
