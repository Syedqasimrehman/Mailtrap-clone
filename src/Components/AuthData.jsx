import { navLinks } from "../constant";
import { Link } from "@tanstack/react-router";
import { usePageContext } from "../context/PageContext";

const AuthData = ({className}) => {
const {isScroll} = usePageContext();
  return (
    <div className={className}>
      {navLinks.slice(-3).map((item) => (
        <li  key={item.id} className={isScroll ? "text-black" : "text-white"}>
          <Link  to={item.url}>{item.title}</Link>
        </li>
      ))}
    </div>
  );
};

export default AuthData;
