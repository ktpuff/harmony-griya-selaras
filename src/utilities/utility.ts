
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';

// To check the current window size
// useMediaQuery takes a CSS media query string and returns true or false depending on whether the screen currently matches it. 
// It also updates automatically when the screen changes (resizing the window, rotating a phone)
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    //A built-in browser function. It returns a MediaQueryList object that represents your query.
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);

    onChange();
    //Tells the browser: "call onChange whenever this query starts or stops matching." Note it fires only when the result flips, not on every pixel of resizing.
    mq.addEventListener('change', onChange); 

    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useIsMobile() {
  return useMediaQuery('(max-width: 575.98px)');
}

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null; // it shows nothing on screen
}