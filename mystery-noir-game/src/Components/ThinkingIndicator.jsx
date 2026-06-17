import { motion } from "framer-motion";

const ThinkingIndicator = () => {
  return (
    <div className="flex items-center gap-3 py-6">
      <motion.div
        className="w-px h-4"
        style={{ background: "#8b0000" }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
      <span
        className="text-xs uppercase tracking-widest italic"
        style={{ color: "#8b0000", letterSpacing: "0.3em" }}
      >
        Investigating
      </span>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="rounded-full"
          style={{
            width: "4px",
            height: "4px",
            background: "#8b0000",
            boxShadow: "0 0 6px rgba(139,0,0,0.8)",
            display: "inline-block",
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
};

export default ThinkingIndicator;