import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered, faClose } from "@fortawesome/free-solid-svg-icons";
import { Link } from "@tanstack/react-router";
import { DarkLogo, Logo } from "../assets/index";
import clsx from "clsx";
import "../style/dropdown.css";
import { usePageContext } from "../context/PageContext";
import MobileNav from "./MobileNav";
import DisktopNav from "./DisktopNav";
// import LanguageChange from "./LanguageChange";

const Navbar = () => {
  const { isClick, isScroll, setIsClick, navRef } = usePageContext();

  return (
    <div
      className={clsx(
        "sticky top-0 ",
        isScroll
          ? "bg-white text-black"
          : "bg-blue-65 border-b border-blue-border-100"
      )}
    >
      <div className="flex justify-between px-[2rem] py-[1rem]">
        <div className="w-[180px] mr-[10px]">
          <Link to="/">
            <img
              className="pointer-events-none"
              src={isScroll ? DarkLogo : Logo}
              alt="Logo"
            />
          </Link>
        </div>

        <div className="lg:hidden">
          <button
            ref={navRef}
            className={clsx(
              "icon",
              isScroll ? "bg-blue-75 text-white" : "bg-white text-black",
              "w-[36px] h-[36px] rounded-[8px] border-none cursor-pointer transition-all text-[15px]"
            )}
            onClick={() => setIsClick((prev) => !prev)}
          >
            <FontAwesomeIcon icon={isClick ? faClose : faBarsStaggered} />
          </button>
        </div>
            <DisktopNav/>
            <MobileNav />
      </div>
    </div>
  );
};

export default Navbar;
