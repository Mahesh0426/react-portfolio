import React, { useState } from "react";

import Hamburger from "../animations/Hamburger";
import NavItem from "../animations/NavItem";

function Navigation() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Toggle the navigation menu
  const toggleMenu = () => setIsNavOpen((prevState) => !prevState);

  // Close the navigation menu when a nav item is clicked
  const clickNavItem = () => {
    setIsNavOpen(false);
  };

  const navItems = [
    { href: "home", label: "Home" },
    { href: "about", label: "About" },
    { href: "experience", label: "Work" },
    { href: "certificates", label: "Certs" },
    { href: "skills", label: "Skills" },
    { href: "projects", label: "Projects" },
    { href: "blog", label: "Blog" },
    { href: "contact", label: "Contact" },
  ];

  return (
    <div className="relative items-center flex max-sm:w-6 max-sm:h-6">
      {/* Hamburger Icon */}
      <Hamburger isOpen={isNavOpen} toggleMenu={toggleMenu} />

      {/* Navigation Items */}
      <ul
        className={`flex justify-center gap-x-7 max-md:gap-x-4 max-sm:bg-paper max-sm:border-l max-sm:border-line max-sm:fixed max-sm:flex-col max-sm:h-screen max-sm:top-0 max-sm:items-center max-sm:justify-center max-sm:gap-y-8 max-sm:w-4/6 max-sm:z-20 ${
          isNavOpen ? "right-0" : "max-sm:-right-full"
        }`}
      >
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            href={item.href}
            activeScroll="active-on-scroll"
            label={item.label}
            clickNavItem={clickNavItem}
          />
        ))}
      </ul>
    </div>
  );
}

export default Navigation;
