import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const noButtonTexts = [
  "No",
  "Are you sure?",
  "Think again",
  "Wrong button",
  "Try the other one",
  "Maybe coffee first?",
  "I will bring dessert",
  "Fine, yes"
];

export default function ProposalSection({ onAccept }) {
  const [noCount, setNoCount] = useState(0);
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const containerRef = useRef(null);

  const handleNoInteraction = () => {
    if (noCount >= noButtonTexts.length - 1) {
      onAccept();
      return;
    }

    setNoCount(prev => prev + 1);
    moveButton();
  };

  const moveButton = () => {
    // If it's the final state, don't move
    if (noCount >= noButtonTexts.length - 2) {
      setNoButtonStyle({});
      return;
    }

    const padding = 24;
    const buttonWidth = 160; 
    const buttonHeight = 50;

    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    // Constrain random positions
    let newX = Math.max(padding, Math.random() * maxX);
    let newY = Math.max(padding, Math.random() * maxY);

    // Keep it away from the center a bit to avoid covering the text
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    if (Math.abs(newX - centerX) < 100 && Math.abs(newY - centerY) < 100) {
      newX = newX < centerX ? newX - 100 : newX + 100;
      newY = newY < centerY ? newY - 100 : newY + 100;
    }

    setNoButtonStyle({
      position: 'fixed',
      left: `${Math.max(padding, Math.min(newX, maxX))}px`,
      top: `${Math.max(padding, Math.min(newY, maxY))}px`,
      zIndex: 50,
      transition: 'all 0.2s ease-in-out'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center w-full relative"
      ref={containerRef}
    >
      <h2 className="text-2xl text-gray-500 mb-4 font-light tracking-wide">
        I wanted to ask you something.
      </h2>
      <h1 className="text-3xl md:text-4xl font-medium text-textPrimary mb-12 max-w-xl leading-tight px-4">
        Would you let me take you out for coffee or dinner this weekend?
      </h1>

      <div className="flex flex-wrap items-center justify-center gap-4 relative w-full h-[100px]">
        <button
          onClick={onAccept}
          className="px-8 py-3 bg-textPrimary text-bgPrimary rounded-full hover:bg-black transition-colors font-medium shadow-md whitespace-nowrap z-10 relative"
        >
          Yes, tell me the plan
        </button>

        <button
          onMouseEnter={handleNoInteraction}
          onClick={handleNoInteraction}
          style={noButtonStyle}
          className={`px-8 py-3 border border-[#e5e0d8] text-textPrimary rounded-full hover:bg-white transition-colors shadow-sm whitespace-nowrap ${noCount === 0 ? 'relative' : ''} ${noCount >= noButtonTexts.length - 1 ? 'bg-textPrimary text-accentRose hover:bg-black !border-none' : 'bg-bgPrimary'}`}
        >
          {noButtonTexts[Math.min(noCount, noButtonTexts.length - 1)]}
        </button>
      </div>

      <p className="mt-16 text-xs text-gray-400 max-w-xs mx-auto">
        This website is biased. You can still say no in real life.
      </p>
    </motion.div>
  );
}
