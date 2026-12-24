import { useEffect, useState } from "react";

const MOBILE_WIDTH = 600;

export const useMobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const isMenuIcon =
        event.target instanceof Element && event.target.matches(".fa-bars");
      setIsMenuOpen((isOpen) => isMenuIcon && !isOpen);
    };

    let previousScroll = window.scrollY;
    const handleScroll = () => {
      if (window.screen.width > MOBILE_WIDTH) return;
      setIsMenuOpen(false);
      setIsHidden(window.scrollY >= previousScroll);
      previousScroll = window.scrollY;
    };

    window.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return { isMenuOpen, isHidden };
};
