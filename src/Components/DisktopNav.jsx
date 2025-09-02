import React from 'react'
import { navLinks } from '../constant'
import { usePageContext } from "../context/PageContext";
import clsx from 'clsx';
import { Link } from '@tanstack/react-router';
import AuthData from './AuthData';
const DisktopNav = () => {
    const {isScroll} = usePageContext()
  return (
     <div className="hidden lg:flex flex-1 justify-between items-center">
          <ul className="flex gap-[2rem]">
            {navLinks.slice(0, -3).map((item) => (
              <li
                key={item.id}
                className={clsx(
                  "navlist text-[14px] font-bold",
                  isScroll ? "text-black" : "text-white"
                )}
              >
                <Link to={item.url}>{item.title}</Link>
              </li>
            ))}
          </ul>
          <AuthData />
        </div>
  )
}

export default DisktopNav