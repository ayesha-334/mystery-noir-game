import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const Home = () => {
  const navigate = useNavigate();
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.08,
        repeat: 8,
        yoyo: true,
        ease: "power1.inOut",
        onComplete: () => gsap.to(titleRef.current, { opacity: 1, duration: 0.3 }),
      }
    );
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, delay: 1.2 }
    );
  }, []);

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden"
      style={{ background: "#050505" }}
    >

      {/* Blood red lantern glow from bottom center */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,0,0,0.35) 0%, rgba(100,0,0,0.15) 40%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Secondary red glow — upper */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "400px",
          height: "300px",
          background: "radial-gradient(circle, rgba(120,0,0,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Drifting red fog left */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "0",
          left: "-10%",
          width: "50%",
          height: "40%",
          background: "radial-gradient(ellipse, rgba(140,0,0,0.08) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{ x: [0, 30, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Drifting red fog right */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "0",
          right: "-10%",
          width: "50%",
          height: "40%",
          background: "radial-gradient(ellipse, rgba(140,0,0,0.08) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{ x: [0, -30, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Left tree branches SVG */}
      <div className="absolute left-0 top-0 h-full pointer-events-none" style={{ width: "280px" }}>
        <svg viewBox="0 0 280 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g stroke="#1a0a0a" strokeWidth="2.5" fill="none" opacity="0.9">
            <path d="M-20,800 Q40,600 20,400 Q0,200 60,0" strokeWidth="6" stroke="#0f0505" />
            <path d="M20,400 Q80,350 120,300" strokeWidth="3" />
            <path d="M120,300 Q150,260 140,220" strokeWidth="2" />
            <path d="M120,300 Q160,310 180,280" strokeWidth="2" />
            <path d="M30,500 Q90,460 130,420" strokeWidth="3" />
            <path d="M130,420 Q170,390 200,360" strokeWidth="2" />
            <path d="M130,420 Q150,450 180,440" strokeWidth="1.5" />
            <path d="M40,600 Q100,570 150,530" strokeWidth="3" />
            <path d="M150,530 Q190,510 220,480" strokeWidth="2" />
            <path d="M150,530 Q160,560 190,560" strokeWidth="1.5" />
            <path d="M10,300 Q50,250 70,180" strokeWidth="2.5" />
            <path d="M70,180 Q90,140 80,100" strokeWidth="1.5" />
            <path d="M70,180 Q100,170 120,150" strokeWidth="1.5" />
            <path d="M200,360 Q230,340 250,310" strokeWidth="1.5" />
            <path d="M180,280 Q200,250 220,230" strokeWidth="1.5" />
            <path d="M220,230 Q240,210 260,200" strokeWidth="1" />
          </g>
        </svg>
      </div>

      {/* Right tree branches SVG */}
      <div className="absolute right-0 top-0 h-full pointer-events-none" style={{ width: "280px" }}>
        <svg viewBox="0 0 280 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g stroke="#1a0a0a" strokeWidth="2.5" fill="none" opacity="0.9">
            <path d="M300,800 Q240,600 260,400 Q280,200 220,0" strokeWidth="6" stroke="#0f0505" />
            <path d="M260,400 Q200,350 160,300" strokeWidth="3" />
            <path d="M160,300 Q130,260 140,220" strokeWidth="2" />
            <path d="M160,300 Q120,310 100,280" strokeWidth="2" />
            <path d="M250,500 Q190,460 150,420" strokeWidth="3" />
            <path d="M150,420 Q110,390 80,360" strokeWidth="2" />
            <path d="M150,420 Q130,450 100,440" strokeWidth="1.5" />
            <path d="M240,600 Q180,570 130,530" strokeWidth="3" />
            <path d="M130,530 Q90,510 60,480" strokeWidth="2" />
            <path d="M130,530 Q120,560 90,560" strokeWidth="1.5" />
            <path d="M270,300 Q230,250 210,180" strokeWidth="2.5" />
            <path d="M210,180 Q190,140 200,100" strokeWidth="1.5" />
            <path d="M210,180 Q180,170 160,150" strokeWidth="1.5" />
            <path d="M80,360 Q50,340 30,310" strokeWidth="1.5" />
            <path d="M100,280 Q80,250 60,230" strokeWidth="1.5" />
            <path d="M60,230 Q40,210 20,200" strokeWidth="1" />
          </g>
        </svg>
      </div>

      {/* Floating ember particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            background: Math.random() > 0.5 ? "#cc0000" : "#ff4400",
            left: `${Math.random() * 100}%`,
            bottom: "0%",
            filter: "blur(0.5px)",
            boxShadow: "0 0 4px rgba(200,0,0,0.8)",
          }}
          animate={{
            y: [0, -(Math.random() * 400 + 200)],
            x: [0, (Math.random() - 0.5) * 100],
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

      {/* Hooded figure silhouette */}
      <div
        className="absolute bottom-0 left-1/2 pointer-events-none"
        style={{ transform: "translateX(-50%)", width: "120px", zIndex: 2 }}
      >
        <svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg" className="w-full">
          {/* Body */}
          <path
            d="M60,20 Q45,30 35,60 Q25,90 20,130 Q15,160 10,200 L110,200 Q105,160 100,130 Q95,90 85,60 Q75,30 60,20 Z"
            fill="#080808"
          />
          {/* Hood */}
          <ellipse cx="60" cy="22" rx="22" ry="26" fill="#080808" />
          {/* Lantern arm */}
          <line x1="85" y1="100" x2="105" y2="130" stroke="#0a0a0a" strokeWidth="3" />
          {/* Lantern glow */}
          <circle cx="108" cy="135" r="6" fill="#cc0000" opacity="0.9" />
          <circle cx="108" cy="135" r="12" fill="rgba(200,0,0,0.3)" />
          <circle cx="108" cy="135" r="20" fill="rgba(180,0,0,0.15)" />
        </svg>
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 35%, #050505 95%)",
          zIndex: 3,
        }}
      />

      {/* Main content */}
      <div className="relative flex flex-col items-center text-center px-6" style={{ zIndex: 4 }}>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 0.6, letterSpacing: "0.5em" }}
          transition={{ duration: 2, delay: 0.5 }}
          className="text-xs uppercase mb-8 tracking-widest"
          style={{ color: "#8b0000" }}
        >
          A Mystery Noir Experience
        </motion.p>

        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold mb-4"
          style={{
            fontFamily: "Georgia, serif",
            color: "#d4c5b0",
            textShadow: "0 0 80px rgba(180,0,0,0.6), 0 0 30px rgba(180,0,0,0.3)",
            letterSpacing: "0.05em",
          }}
        >
          SHADOW
          <br />
          <span style={{ color: "#cc0000", textShadow: "0 0 40px rgba(200,0,0,0.8)" }}>
            &amp; LIES
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl mb-20 max-w-md"
          style={{
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            color: "#9a8a7a",
          }}
        >
          "Every city has its secrets. Every secret has a price."
        </p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ duration: 1, delay: 1.5 }}
          className="h-px mb-16"
          style={{ background: "linear-gradient(to right, transparent, #8b0000, transparent)" }}
        />

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/game")}
          className="relative px-12 py-4 uppercase tracking-widest text-sm cursor-pointer overflow-hidden group"
          style={{
            border: "1px solid #8b0000",
            color: "#d4c5b0",
            background: "transparent",
            fontFamily: "Georgia, serif",
          }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "#8b0000" }}
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <span className="relative z-10 group-hover:text-white transition-colors duration-300">
            Begin Investigation
          </span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1, delay: 3 }}
          className="text-xs mt-12 tracking-widest uppercase"
          style={{ color: "#8b0000" }}
        >
          Your choices shape the story
        </motion.p>
      </div>
    </div>
  );
};

export default Home;