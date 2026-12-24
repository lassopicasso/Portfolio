import { useEffect } from "react";

// The browser looks for the section before React has rendered it
export const useScrollToHash = () => {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
};
