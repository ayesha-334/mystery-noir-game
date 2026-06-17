import { motion } from "framer-motion";

const ChoiceCards = ({ choices, onChoice, disabled }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto px-8 pb-12"
    >
      <p
        className="text-xs uppercase tracking-widest mb-6 text-center"
        style={{ color: "#8b0000", letterSpacing: "0.4em" }}
      >
        — Choose your next move —
      </p>

      <div className="flex flex-col gap-3">
        {choices.map((choice, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.15 }}
            whileHover={{ x: 8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !disabled && onChoice(choice)}
            disabled={disabled}
            className="relative text-left px-6 py-4 cursor-pointer group overflow-hidden"
            style={{
              border: "1px solid #1a0000",
              background: "rgba(139,0,0,0.04)",
              fontFamily: "Georgia, serif",
              transition: "border-color 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#8b0000"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#1a0000"}
          >
            {/* Hover glow */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "rgba(139,0,0,0.06)" }}
            />

            {/* Red glow left edge on hover */}
            <div
              className="absolute left-0 top-0 bottom-0 w-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "#8b0000", boxShadow: "0 0 8px rgba(139,0,0,0.8)" }}
            />

            <span
              className="text-xs mr-4 font-mono"
              style={{ color: "#8b0000" }}
            >
              0{index + 1}
            </span>

            <span
              className="transition-colors duration-300 group-hover:text-white"
              style={{ color: "#c9d4c0" }}
            >
              {choice}
            </span>

            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: "#8b0000" }}
            >
              →
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default ChoiceCards;