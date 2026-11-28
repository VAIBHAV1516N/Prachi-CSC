import { useEffect, useRef, useState } from 'react';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  characters?: string;
}

export function DecryptedText({
  text,
  className = '',
  speed = 28,
  characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ',
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const hasAnimated = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  const runScramble = () => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '-' || char === ':') return char;
            if (idx < iteration) return text[idx];
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    setDisplayText(text);
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          runScramble();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={`inline-block tabular-nums ${className}`}
    >
      {displayText}
    </span>
  );
}
