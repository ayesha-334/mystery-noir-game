import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const StoryDisplay = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsDone(false);
    if (!text) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setIsDone(true);
        if (onComplete) onComplete();
      }
    }, 25);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative max-w-2xl mx-auto px-8 py-8"
    >
      {/* Left red border */}
      <motion.div
        className="absolute left-0 top-4 bottom-4 w-px"
        style={{ background: "linear-gradient(to bottom, transparent, #8b0000, transparent)" }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Story text */}
      <p
        className="text-lg leading-relaxed"
        style={{
          fontFamily: "Georgia, serif",
          color: "#c9d4c0",
          textShadow: "0 0 20px rgba(180,0,0,0.1)",
          lineHeight: "1.9",
        }}
      >
        {displayedText}
        {!isDone && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block ml-1 align-middle"
            style={{
              width: "2px",
              height: "18px",
              background: "#cc0000",
              boxShadow: "0 0 8px rgba(200,0,0,0.8)",
              display: "inline-block",
            }}
          />
        )}
      </p>
    </motion.div>
  );
};

export default StoryDisplay;