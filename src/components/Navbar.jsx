import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navlinks = [
  {
    title: "Home",
    link: "/#Home",
  },
  {
    title: "About Us",
    link: "https://opensource.tcetmumbai.in/docs/about-tcetopensource",
    newtab: true,
  },
  // {
  //   title: "Suggestions",
  //   link: "/#Suggestions",
  //   // newtab: true,
  // },
  {
    title: "Template",
    link: "https://drive.google.com/file/d/1B8GQfwNDrbeSp5FnU8lrQaWFD7efUL3t/view",
    newtab: true,
  },
  {
    title: "Features",
    link: "/#Features",
    // link: "https://opensource.tcetmumbai.in/docs/projects/tcet-linux/about-tcet-linux",
    // newtab: true,
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleMenu = () => {
    setOpen((prev) => !prev);
    console.log(open);
  };
  return (
    <div className="bg-[#0C1030] font-sans">
      <div className="mx-auto  p-4  lg:p-8">
        <div className="flex items-center justify-between h-16 pl-4 ">
          {/* Logo */}
          <div
            className="flex items-center gap-3 rounded-full border-2 border-white border-opacity-25"
            style={{
              background:
                "linear-gradient(218.92deg, rgba(255, 255, 255, 0.25) 30.2%, rgba(255, 255, 255, 0) 105.59%)",
              backdrop: "blur(4px)"
            }}>
            <img src="/Footer/logo.png" alt="" className="h-[48px] p-1" />
            <a href="/" className="text-white">
              
              <h2 className="text-white font-{400} text-base pr-2.5">
                Resume screener
              </h2>
            </a>
          </div>
          {/* Navlinks */}
          <div className="hidden md:flex">
            <div className="text-base 2xl:text-lg ml-10 flex items-baseline space-x-2">
              {navlinks.map((link, index) => (
                <a
                  key={index}
                  className="text-[#E4E7EC] transition-all duration-500 hover:bg-[#475467] hover:text-[#E0EAFF] px-2 py-1 rounded-md text-md font-medium"
                  href={link.link}
                  target={link.newtab ? "_blank" : undefined}
                  rel={link.newtab ? "noopener noreferrer" : undefined}>
                  {link.title}
                </a>
              ))}

              <div className="!ml-8 border-2 border-[#475467] rounded-lg">
                <a
                  href="/#get-started"
                  className="inline-flex items-center text-[#E0EAFF] border-1 border-white py-1 px-2 focus:outline-none rounded md:mt-0 hover:bg-[#475467] hover:text-[#E0EAFF] text-base 2xl:text-lg">
                  Get Started
                </a>
              </div>
            </div>
          </div>
          {/* hamburger */}
          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              onClick={handleMenu}
              className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:ring-white focus:outline-none focus:ring-2 focus:rig-offset-2 focus:ring-offset-white focus:ring-white">
              <span className="sr-only">Open main menu</span>
              {open === true ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Nav */}
      {open ? (
        <div className="flex flex-col  md:hidden">
          <div className="px-2 pt-1 pb-3 space-y-1 sm:px-3">
            {navlinks.map((link, index) => (
              <a
                key={index}
                className="text-center cursor-pointer text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                href={link.link}
                target={link.newtab ? "_blank" : undefined}
                rel={link.newtab ? "noopener noreferrer" : undefined}>
                {link.title}
              </a>
            ))}
            <a
              href="/#get-started"
              className="text-center cursor-pointer text-[#E0EAFF] hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Get Started
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Navbar;
