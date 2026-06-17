import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import StoryDisplay from "../Components/StoryDisplay";
import ChoiceCards from "../Components/ChoiceCards";
import ThinkingIndicator from "../Components/ThinkingIndicator";

const API_URL = "http://localhost:5000/api/story";

const Game = () => {
  const navigate = useNavigate();
  const [story, setStory] = useState("");
  const [choices, setChoices] = useState([]);
  const [history, setHistory] = useState("");
  const [isThinking, setIsThinking] = useState(true);
  const [typingDone, setTypingDone] = useState(false);
  const [turn, setTurn] = useState(1);
  const [isEnding, setIsEnding] = useState(false);
  const [error, setError] = useState(null);

  const fetchStory = async (userChoice, currentTurn) => {
    setIsThinking(true);
    setTypingDone(false);
    setChoices([]);
    setError(null);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history, userChoice, turn: currentTurn }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setStory(data.story);
      setHistory((prev) => prev + " " + data.story);

      if (currentTurn >= 7 || !data.choices || data.choices.length === 0) {
        setIsEnding(true);
        setChoices([]);
      } else {
        setChoices(data.choices);
      }
    } catch (err) {
      console.error(err);
      setError("The case file was lost in the rain... (Could not reach the server)");
    } finally {
      setIsThinking(false);
    }
  };

  useEffect(() => {
    fetchStory("", 1);
  }, []);

  const handleChoice = (choice) => {
    const nextTurn = turn + 1;
    setTurn(nextTurn);
    fetchStory(choice, nextTurn);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#050505" }}>

      {/* Background red glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "-20%", left: "50%", transform: "translateX(-50%)",
          width: "800px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(140,0,0,0.2) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Secondary top-corner glows */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "-10%", left: "-10%", width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(100,0,0,0.1) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "-10%", right: "-10%", width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(100,0,0,0.1) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Faint tree silhouettes on edges, matching Home page */}
      <div className="absolute left-0 top-0 h-full pointer-events-none opacity-50" style={{ width: "160px" }}>
        <svg viewBox="0 0 280 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g stroke="#150505" strokeWidth="2" fill="none">
            <path d="M-20,800 Q40,600 20,400 Q0,200 60,0" strokeWidth="5" stroke="#0d0404" />
            <path d="M20,400 Q80,350 120,300" strokeWidth="2.5" />
            <path d="M30,500 Q90,460 130,420" strokeWidth="2.5" />
            <path d="M40,600 Q100,570 150,530" strokeWidth="2.5" />
            <path d="M10,300 Q50,250 70,180" strokeWidth="2" />
          </g>
        </svg>
      </div>
      <div className="absolute right-0 top-0 h-full pointer-events-none opacity-50" style={{ width: "160px" }}>
        <svg viewBox="0 0 280 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g stroke="#150505" strokeWidth="2" fill="none">
            <path d="M300,800 Q240,600 260,400 Q280,200 220,0" strokeWidth="5" stroke="#0d0404" />
            <path d="M260,400 Q200,350 160,300" strokeWidth="2.5" />
            <path d="M250,500 Q190,460 150,420" strokeWidth="2.5" />
            <path d="M240,600 Q180,570 130,530" strokeWidth="2.5" />
            <path d="M270,300 Q230,250 210,180" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Floating embers */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            background: "#cc0000",
            left: `${Math.random() * 100}%`,
            bottom: "0%",
            boxShadow: "0 0 4px rgba(200,0,0,0.8)",
          }}
          animate={{
            y: [0, -(Math.random() * 350 + 150)],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, #050505 95%)" }}
      />

      {/* Top bar - title + turn counter only */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex items-center justify-between px-8 pt-6"
      >
        <div style={{ width: "60px" }} /> {/* spacer to balance layout */}

        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: "#d4c5b0", fontFamily: "Georgia, serif", letterSpacing: "0.35em" }}
        >
          Shadow &amp; Lies
        </p>

        <p className="text-xs uppercase tracking-widest" style={{ color: "#8b0000" }}>
          {isEnding ? "Closed" : `${turn} / 7`}
        </p>
      </motion.div>

      {/* Case label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 text-center pt-4 pb-2"
      >
        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: "#8b0000", letterSpacing: "0.4em" }}
        >
          — Case File 001: The Crane Conspiracy —
        </p>
      </motion.div>

      <div
        className="w-24 h-px mx-auto my-4 opacity-40"
        style={{ background: "linear-gradient(to right, transparent, #8b0000, transparent)" }}
      />

      {/* Error message */}
      {error && <p className="relative z-10 text-center text-red-700 text-sm mb-4">{error}</p>}

      {/* Story text */}
      <div className="relative z-10">
        {!isThinking && story && (
          <AnimatePresence mode="wait">
            <motion.div
              key={story}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <StoryDisplay text={story} onComplete={() => setTypingDone(true)} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Thinking indicator */}
      <div className="relative z-10 flex justify-center">
        {isThinking && <ThinkingIndicator />}
      </div>

      {/* Choice cards */}
      <div className="relative z-10">
        <AnimatePresence>
          {typingDone && !isThinking && choices.length > 0 && (
            <ChoiceCards choices={choices} onChoice={handleChoice} disabled={isThinking} />
          )}
        </AnimatePresence>
      </div>

      {/* Ending screen */}
      <AnimatePresence>
        {isEnding && typingDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative z-10 text-center py-12"
          >
            <div
              className="w-24 h-px mx-auto mb-8"
              style={{ background: "linear-gradient(to right, transparent, #8b0000, transparent)" }}
            />
            <p
              className="text-xs uppercase tracking-widest mb-8"
              style={{ color: "#8b0000", letterSpacing: "0.4em" }}
            >
              — The End —
            </p>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#8b0000" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="px-10 py-3 text-sm uppercase tracking-widest transition-all duration-300"
              style={{
                border: "1px solid #8b0000", color: "#d4c5b0",
                background: "transparent", fontFamily: "Georgia, serif",
              }}
            >
              Play Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Case - now a subtle floating icon button, bottom-left */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        whileHover={{ opacity: 1, scale: 1.1 }}
        transition={{ duration: 0.3 }}
        onClick={() => navigate("/")}
        className="fixed bottom-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full"
        style={{
          border: "1px solid #4a0000",
          background: "rgba(10,0,0,0.6)",
          backdropFilter: "blur(6px)",
          color: "#a05050",
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "Georgia, serif" }}>
          Exit
        </span>
      </motion.button>

    </div>
  );
};

export default Game;