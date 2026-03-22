'use client';

import { useState, useRef } from 'react';

interface DecryptedTextProps {
  text: string;
}

export default function DecryptedText({ text }: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isDecrypted, setIsDecrypted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

  const startDecryption = () => {
    setIsDecrypted(false);
    let iterations = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text.split('').map((_, index) => {
          if (index < iterations) return text[index];
          return characters[Math.floor(Math.random() * characters.length)];
        }).join('')
      );

      iterations += 1 / 3;

      if (iterations >= text.length) {
        clearInterval(intervalRef.current!);
        setDisplayText(text);
        setIsDecrypted(true);
      }
    }, 40);
  };

  const stopDecryption = () => {
    setIsDecrypted(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayText(text);
  };

  return (
    <h1
      onMouseEnter={startDecryption}
      onMouseLeave={stopDecryption}
      className="relative inline-block text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-space-grotesk font-black uppercase tracking-[0.1em] sm:tracking-[0.15em] cursor-crosshair transition-all duration-300 transform-gpu"
      style={{
        // Only change appearance once fully decrypted, not during scramble
        color: isDecrypted ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.03)',
        WebkitTextStroke: isDecrypted ? '0px transparent' : '1px rgba(255,255,255,0.6)',
      }}
    >
      {displayText}
    </h1>
  );
}