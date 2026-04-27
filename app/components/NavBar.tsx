import React from "react";
import { Link } from "react-router";

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link to="/">
        <p className="text-2xl font-bold text-gradient">ResumeMind</p>
      </Link>

      <Link to="/upload" className="primary-button w-fit">
        Upload Resume
      </Link>
    </nav>
  );
};

export default NavBar;
