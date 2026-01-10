import { useState, useEffect, useRef } from 'react';

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!#$%^&*()_+{}[];<>/";

const HackerText = ({ text = "Loading..." }) => {
  const [displayText, setDisplayText] = useState(text);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!text || typeof text !== 'string') return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        let iteration = 0;
        const interval = setInterval(() => {
          setDisplayText(() => 
            text.split("").map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return letters[Math.floor(Math.random() * letters.length)];
            }).join("")
          );
          if (iteration >= text.length) {
            clearInterval(interval);
          }
          iteration += 1 / 3;
        }, 30);
      }
    });
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [text]);
  return <span ref={elementRef}>{displayText}</span>;
};

export default HackerText;