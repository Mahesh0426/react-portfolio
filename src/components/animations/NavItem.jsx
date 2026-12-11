import React from "react";
import { Link } from "react-scroll";

const NavItem = ({ label, href, clickNavItem, activeScroll }) => {
  return (
    <li>
      <Link
        to={href}
        activeClass={activeScroll}
        className="cursor-pointer text-sm text-muted hover:text-ink transition-colors pb-1"
        onClick={clickNavItem}
        spy={true}
        offset={-100}
      >
        {label}
      </Link>
    </li>
  );
};

export default NavItem;
