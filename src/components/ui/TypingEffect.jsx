import React, { useState, useEffect } from 'react';

export const TypingEffect = ({ words, speed = 80, delay = 1800 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    let timer;
    const currentWord = words[currentWordIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
      }, speed / 1.8);
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) => currentWord.slice(0, prev.length + 1));
      }, speed);
    }
    
    if (!isDeleting && displayedText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }
    
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex, words, speed, delay]);
  
  return (
    <span className="border-r-2 border-brand-accent pr-1.5 animate-pulse inline-block min-h-[1.5em] text-brand-accent">
      {displayedText}
    </span>
  );
};

export default TypingEffect;
