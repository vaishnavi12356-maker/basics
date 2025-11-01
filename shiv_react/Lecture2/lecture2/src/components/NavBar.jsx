import React from "react";

const NavBar = () => {
  return (
    <div className="w-full font-[Poppins]">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-10 py-2">
        <div>
          {/* Removed w-full + m-20, just keep logo sized & aligned */}
          <img className="h-20 w-auto" src="../Frame 2 1.png" alt="Logo" />
        </div>
        <div>
          <ul className="list-none flex gap-10 text-lg font-semibold">
            <li>HOME</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
