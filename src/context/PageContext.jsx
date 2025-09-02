/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState, useEffect } from "react";
import useOnclickOutside from "react-cool-onclickoutside";
export const PageContext = createContext();
export const usePageContext = () => useContext(PageContext);

export const PageProvider = ({ children }) => {
    const [isScroll, setIsScroll] = useState(false);
    const [isClick, setIsClick] = useState(false);
    const navRef = useOnclickOutside(() => setIsClick(false));

  

  useEffect(() => {
    setIsClick((pre) => !pre);
    const handalScroll = () => {
      const ScrollY = window.scrollY;
      if (ScrollY > 1) setIsScroll(true);
      else {
        setIsScroll(false);
      }
    };
    window.addEventListener("scroll", handalScroll);
    return () => window.removeEventListener("scroll", handalScroll);
  }, []);

//   const useOnClickOutSide = (ref, handler) => {
//     useEffect(() => {
//       const listener = (e) => {
//         if (!ref.current || ref.current.contains(e.target)) {
//           return;
//         }
//         handler(e);
//       };
//       document.addEventListener("mousedown", listener);
//       document.addEventListener("touchstart", listener);
//       return () => {
//         document.removeEventListener("mousedown", listener);
//         document.removeEventListener("touchstart", listener);
//       };
//     }, [ref, handler]);
//   };


  const defaultData = {
    isClick,
    isScroll,
    setIsClick,
    setIsScroll,
    navRef,
  };

  return (
    <PageContext.Provider value={defaultData}>{children}</PageContext.Provider>
  );
  //   useEffect(() => {}, []);
};
