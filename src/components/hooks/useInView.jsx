import { useState, useEffect, useRef } from "react";

/**
 * Custom Hook for Intersection Observer (Scroll Animations)
 * @param {number} threshold - The percentage of the target's visibility needed to trigger the callback.
 * @returns {[object, boolean]} - A ref object and a boolean indicating if the element is in view.
 */
const useInView = (threshold = 0.1) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    
    // Cleanup function
    return () => {
      if (observer) observer.disconnect();
    };
  }, [threshold]);

  return [ref, isInView];
};

export default useInView;