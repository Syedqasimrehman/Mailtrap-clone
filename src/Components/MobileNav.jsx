import React from "react";
import { navLinks } from "../constant";
import { usePageContext } from "../context/PageContext";
import clsx from "clsx";
import { Link } from "@tanstack/react-router";
import AuthData from "./AuthData";
const MobileNav = () => {
  const { isClick, navRef } = usePageContext();
  return (
    <div
      ref={navRef}
      className={clsx(
        "navdrop lg:hidden absolute top-full left-0 w-full bg-white shadow-lg",
        isClick ? "block" : "hidden"
      )}
    >
      <ul className="flex justify-between flex-col p-4">
        {navLinks.slice(0, -3).map((item) => (
          <li
            key={item.id}
            className="navlist mb-3 text-[14px] font-bold text-black"
          >
            <Link to={item.url}>{item.title}</Link>
          </li>
        ))}
      </ul>
     
        <AuthData className={"flex text-black"} />
     
    </div>
  );
};

export default MobileNav;
