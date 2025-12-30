/**
 * AI Assistant Character with Dynamic Facial Expressions
 * Displays different emotions based on context and time
 */

import { motion } from 'motion/react';

interface AIAssistantCharacterProps {
  mood: 'normal' | 'sleeping' | 'excited' | 'thinking' | 'surprised' | 'embarrassed' | 'shy' | 'tired' | 'angry' | 'happy' | 'sad' | 'crying' | 'helpless';
  size?: 'small' | 'medium' | 'large';
}

export default function AIAssistantCharacter({ mood, size = 'medium' }: AIAssistantCharacterProps) {
  const sizeMap = {
    small: { width: 40, height: 47 },
    medium: { width: 60, height: 70 },
    large: { width: 80, height: 93 },
  };

  const dimensions = sizeMap[size];

  // Face expressions based on mood
  const getFaceExpression = () => {
    switch (mood) {
      case 'sleeping':
        return (
          <>
            {/* Closed eyes */}
            <path d="M35 45 L40 45" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 45 L55 45" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            {/* Sleeping mouth */}
            <circle cx="45" cy="55" r="3" fill="#1B1B1B" opacity="0.3" />
            {/* Sleep bubbles */}
            <motion.circle
              cx="65"
              cy="30"
              r="3"
              fill="#6C63FF"
              opacity="0.4"
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            />
            <motion.circle
              cx="70"
              cy="22"
              r="4"
              fill="#6C63FF"
              opacity="0.3"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </>
        );
      
      case 'excited':
        return (
          <>
            {/* Wide eyes */}
            <circle cx="37" cy="45" r="3" fill="#1B1B1B" />
            <circle cx="53" cy="45" r="3" fill="#1B1B1B" />
            <circle cx="36" cy="44" r="1" fill="#FFFFFF" />
            <circle cx="52" cy="44" r="1" fill="#FFFFFF" />
            {/* Big smile */}
            <path d="M35 55 Q45 62 55 55" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Sparkles */}
            <motion.text
              x="20"
              y="30"
              fontSize="12"
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ✨
            </motion.text>
          </>
        );
      
      case 'thinking':
        return (
          <>
            {/* Looking up eyes */}
            <circle cx="37" cy="42" r="2" fill="#1B1B1B" />
            <circle cx="53" cy="42" r="2" fill="#1B1B1B" />
            {/* Thoughtful mouth */}
            <path d="M38 55 L52 55" stroke="#1B1B1B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Thought bubble */}
            <motion.text
              x="60"
              y="25"
              fontSize="16"
              animate={{ y: [25, 22, 25] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💭
            </motion.text>
          </>
        );
      
      case 'surprised':
        return (
          <>
            {/* Wide open eyes */}
            <circle cx="37" cy="45" r="4" fill="none" stroke="#1B1B1B" strokeWidth="2" />
            <circle cx="53" cy="45" r="4" fill="none" stroke="#1B1B1B" strokeWidth="2" />
            <circle cx="37" cy="45" r="2" fill="#1B1B1B" />
            <circle cx="53" cy="45" r="2" fill="#1B1B1B" />
            {/* O mouth */}
            <circle cx="45" cy="58" r="4" fill="none" stroke="#1B1B1B" strokeWidth="2" />
            {/* Exclamation */}
            <motion.text
              x="62"
              y="35"
              fontSize="20"
              fill="#FF6B6B"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              ❗
            </motion.text>
          </>
        );
      
      case 'embarrassed':
        return (
          <>
            {/* Closed happy eyes */}
            <path d="M34 45 Q37 43 40 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M50 45 Q53 43 56 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Embarrassed smile */}
            <path d="M38 56 Q45 59 52 56" stroke="#1B1B1B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="30" cy="50" r="5" fill="#FF9999" opacity="0.4" />
            <circle cx="60" cy="50" r="5" fill="#FF9999" opacity="0.4" />
            {/* Sweat drop */}
            <motion.path
              d="M25 40 Q26 42 25 44 Q24 42 25 40"
              fill="#6C63FF"
              opacity="0.5"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </>
        );
      
      case 'shy':
        return (
          <>
            {/* Looking away eyes */}
            <circle cx="35" cy="45" r="2" fill="#1B1B1B" />
            <circle cx="51" cy="45" r="2" fill="#1B1B1B" />
            {/* Small smile */}
            <path d="M40 56 Q45 58 50 56" stroke="#1B1B1B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="30" cy="52" r="4" fill="#FFB3BA" opacity="0.5" />
            <circle cx="60" cy="52" r="4" fill="#FFB3BA" opacity="0.5" />
          </>
        );
      
      case 'tired':
        return (
          <>
            {/* Half-closed eyes */}
            <path d="M34 45 L40 45" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 45 L56 45" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <circle cx="37" cy="48" r="1" fill="#1B1B1B" />
            <circle cx="53" cy="48" r="1" fill="#1B1B1B" />
            {/* Tired mouth */}
            <path d="M40 56 L50 56" stroke="#1B1B1B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Dark circles */}
            <ellipse cx="37" cy="50" rx="6" ry="3" fill="#1B1B1B" opacity="0.1" />
            <ellipse cx="53" cy="50" rx="6" ry="3" fill="#1B1B1B" opacity="0.1" />
          </>
        );
      
      case 'angry':
        return (
          <>
            {/* Angry eyebrows */}
            <path d="M33 42 L40 44" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <path d="M57 42 L50 44" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            {/* Angry eyes */}
            <circle cx="37" cy="47" r="2" fill="#1B1B1B" />
            <circle cx="53" cy="47" r="2" fill="#1B1B1B" />
            {/* Frown */}
            <path d="M38 58 Q45 55 52 58" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Anger mark */}
            <motion.text
              x="18"
              y="35"
              fontSize="16"
              fill="#FF6B6B"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              💢
            </motion.text>
          </>
        );
      
      case 'sad':
        return (
          <>
            {/* Sad eyebrows */}
            <path d="M33 42 L40 40" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <path d="M57 42 L50 40" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            {/* Sad eyes */}
            <circle cx="37" cy="46" r="2.5" fill="#1B1B1B" />
            <circle cx="53" cy="46" r="2.5" fill="#1B1B1B" />
            <circle cx="36" cy="45" r="0.8" fill="#FFFFFF" />
            <circle cx="52" cy="45" r="0.8" fill="#FFFFFF" />
            {/* Sad mouth */}
            <path d="M38 58 Q45 54 52 58" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
      
      case 'crying':
        return (
          <>
            {/* Crying eyes */}
            <path d="M34 45 Q37 43 40 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M50 45 Q53 43 56 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Tears */}
            <motion.path
              d="M37 48 Q36 52 37 54 Q38 52 37 48"
              fill="#6C63FF"
              opacity="0.6"
              animate={{ y: [0, 8, 8], opacity: [0.6, 0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path
              d="M53 48 Q52 52 53 54 Q54 52 53 48"
              fill="#6C63FF"
              opacity="0.6"
              animate={{ y: [0, 8, 8], opacity: [0.6, 0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            {/* Crying mouth */}
            <path d="M38 58 Q45 53 52 58" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* More tears */}
            <motion.circle
              cx="35"
              cy="52"
              r="2"
              fill="#6C63FF"
              opacity="0.4"
              animate={{ y: [0, 10, 10], opacity: [0.4, 0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle
              cx="55"
              cy="52"
              r="2"
              fill="#6C63FF"
              opacity="0.4"
              animate={{ y: [0, 10, 10], opacity: [0.4, 0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
            />
          </>
        );
      
      case 'helpless':
        return (
          <>
            {/* Helpless eyebrows */}
            <path d="M33 42 L40 40" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            <path d="M57 42 L50 40" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" />
            {/* Helpless eyes */}
            <circle cx="37" cy="46" r="2" fill="#1B1B1B" />
            <circle cx="53" cy="46" r="2" fill="#1B1B1B" />
            {/* Helpless mouth */}
            <path d="M40 56 L50 56" stroke="#1B1B1B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Sweat drops */}
            <motion.path
              d="M28 40 Q29 43 28 45 Q27 43 28 40"
              fill="#6C63FF"
              opacity="0.5"
              animate={{ y: [0, 4, 0], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path
              d="M62 40 Q63 43 62 45 Q61 43 62 40"
              fill="#6C63FF"
              opacity="0.5"
              animate={{ y: [0, 4, 0], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            />
          </>
        );
      
      case 'happy':
        return (
          <>
            {/* Happy eyes */}
            <path d="M34 45 Q37 43 40 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M50 45 Q53 43 56 45" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Happy smile */}
            <path d="M35 54 Q45 60 55 54" stroke="#1B1B1B" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
      
      default: // normal
        return (
          <>
            {/* Normal eyes */}
            <circle cx="37" cy="45" r="2.5" fill="#1B1B1B" />
            <circle cx="53" cy="45" r="2.5" fill="#1B1B1B" />
            <circle cx="36" cy="44" r="0.8" fill="#FFFFFF" />
            <circle cx="52" cy="44" r="0.8" fill="#FFFFFF" />
            {/* Normal mouth */}
            <path d="M38 56 Q45 58 52 56" stroke="#1B1B1B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      width={dimensions.width}
      height={dimensions.height}
      viewBox="0 0 90 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body - simplified character shape */}
      <motion.ellipse
        cx="45"
        cy="60"
        rx="35"
        ry="40"
        fill="#F5F5F5"
        stroke="#E0E0E0"
        strokeWidth="2"
        animate={mood === 'sleeping' ? { y: [0, 2, 0] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* Head */}
      <motion.circle
        cx="45"
        cy="35"
        r="25"
        fill="#FFFFFF"
        stroke="#E0E0E0"
        strokeWidth="2"
        animate={
          mood === 'excited' 
            ? { scale: [1, 1.05, 1] }
            : mood === 'embarrassed'
            ? { rotate: [0, -5, 5, 0] }
            : {}
        }
        transition={{ duration: 1, repeat: Infinity }}
      />

      {/* Facial expressions */}
      <g>{getFaceExpression()}</g>
    </svg>
  );
}