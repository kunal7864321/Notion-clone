import { useEffect, useRef } from "react";

export const useAutosave = (callback, delay = 500) => {
  const timeoutRef = useRef(undefined);

  useEffect(() => {
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(callback, delay);

    return () => window.clearTimeout(timeoutRef.current);
  }, [callback, delay]);
};
