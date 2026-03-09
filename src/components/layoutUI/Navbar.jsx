import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const Navbar = () => {
  const [open, setopen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];
  return (
    <>
      {/* Navbar */}
      <div className="h-15 w-full px-10 md:px-20 lg:px-40 xl:px-50 bg-gray-900 flex items-center justify-between font-mono fixed top-0 border-b-2 border-cyan-100/30 z-50">
        <div>
          <h1 className="text-2xl  font-bold text-cyan-500 hover:text-cyan-300">
            Des.
          </h1>
        </div>

        {/* desktop menu */}
        <div className="hidden md:flex  gap-10">
          {navLinks.map((menu) => (
            <a
              key={menu.name}
              href={menu.href}
              className="text-gray-400 hover:text-gray-200"
            >
              {menu.name}
            </a>
          ))}
        </div>

        {/* mobile button */}
        <div className="md:hidden ">
          <button onClick={() => setopen(!open)}>
            {open ? (
              <X className="text-white" />
            ) : (
              <Menu className="text-white" />
            )}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden fixed top-15 w-full left-0 flex flex-col rounded-md px-5 gap-5 md:w-2/6  py-5 bg-gray-800/100 z-50">
          {navLinks.map((menu) => (
            <a
              key={menu.name}
              href={menu.href}
              className="text-white p-1 px-5"
              onClick={() => setopen(false)}
            >
              {menu.name}
            </a>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;
