import React from "react";
import { Link } from "react-scroll";
import Navigation from "./Navigation";
import ThemeToggle from "../animations/ThemeToggle";

function Header() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-paper/85 backdrop-blur-md">
      <div className="flex justify-between items-center max-w-5xl mx-auto px-6 h-16">
        <Link to="home" className="cursor-pointer font-display text-xl font-semibold">
          Mahesh<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-6 max-sm:gap-4">
          <Navigation />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Header;
