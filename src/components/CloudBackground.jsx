import { motion } from "framer-motion";

const Cloud = ({ delay, duration, top, scale, opacity }) => (
  <motion.div
    initial={{ x: "-20vw", opacity: 0 }}
    animate={{ 
      x: "110vw", 
      opacity: [0, opacity, opacity, 0] 
    }}
    transition={{
      duration: duration,
      repeat: Infinity,
      delay: delay,
      ease: "linear",
    }}
    className="absolute pointer-events-none"
    style={{ top, scale, filter: "blur(4px)" }}
  >
    <svg width="200" height="120" viewBox="0 0 200 120" fill="white">
      <circle cx="50" cy="70" r="40" opacity="0.8" />
      <circle cx="90" cy="60" r="50" opacity="0.9" />
      <circle cx="140" cy="75" r="40" opacity="0.8" />
    </svg>
  </motion.div>
);

export const CloudBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden z-0 bg-gradient-to-b from-sky-400 to-blue-600">
      {/* Background Layer (Slow/Small) */}
      <Cloud delay={0} duration={40} top="15%" scale={0.5} opacity={0.3} />
      <Cloud delay={15} duration={55} top="40%" scale={0.4} opacity={0.2} />
      
      {/* Mid Layer */}
      <Cloud delay={5} duration={30} top="25%" scale={0.8} opacity={0.4} />
      <Cloud delay={20} duration={35} top="60%" scale={0.7} opacity={0.3} />
      
      {/* Foreground Layer (Fast/Large) */}
      <Cloud delay={10} duration={20} top="10%" scale={1.2} opacity={0.5} />
    </div>
  );
};