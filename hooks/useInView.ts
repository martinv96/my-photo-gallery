"use client";

import { useRef, useState, useEffect } from "react";

export default function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const currentElement = ref.current; // copy ref.current here
    if (!currentElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(currentElement);

    return () => {
      observer.unobserve(currentElement); // use the copied element here
    };
  }, [threshold]);

  return { ref, isInView };
}
