import { motion } from 'motion/react';

interface BrandLogoProps {
  className?: string;
  size?: number;
  interactive?: boolean;
}

export default function BrandLogo({ className = '', size = 180, interactive = true }: BrandLogoProps) {
  // SVG drawing configuration
  const viewWidth = 400;
  const viewHeight = 400;

  // Animation variants
  const floatAnimation = (delay: number) => ({
    animate: {
      y: [0, -10, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }
    }
  });

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut" }
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`} style={{ width: size, height: size * 1.1 }}>
      <div className="relative w-full aspect-square bg-[var(--bg-primary)] border border-slate-200/50 dark:border-slate-800/40 rounded-xl overflow-hidden shadow-sm brand-grid flex items-center justify-center p-4">
        {/* Decorative Grid Lines are loaded from the CSS class brand-grid */}
        <svg
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          className="w-full h-full max-w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* FLOATING SHAPES FROM THE BRAND IMAGE */}
          
          {/* Floating Triangle (Top) */}
          <motion.polygon
            points="240,50 270,100 210,100"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-slate-400 dark:text-slate-600 opacity-80"
            {...(interactive ? floatAnimation(1) : {})}
          />

          {/* Floating Circle (Right) */}
          <motion.circle
            cx="340"
            cy="240"
            r="25"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-slate-400 dark:text-slate-600 opacity-80"
            {...(interactive ? floatAnimation(2) : {})}
          />

          {/* Floating Square/Diamond (Left Bottom) */}
          <motion.rect
            x="50"
            y="240"
            width="40"
            height="40"
            rx="4"
            transform="rotate(28 70 260)"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-slate-400 dark:text-slate-600 opacity-80"
            {...(interactive ? floatAnimation(3) : {})}
          />

          {/* MAIN MONOGRAM SYMBOL "E" */}
          {/* Left Green Channel */}
          <motion.path
            d="M 185 278 L 98 181 C 98 181 120 156 150 120 L 185 79 L 185 146 L 152 181 L 185 214 L 185 278 Z"
            stroke="#006341"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />
          {/* Parallel shadow / details for Green Channel */}
          <motion.path
            d="M 185 258 L 118 181 L 185 100 L 185 146 L 165 170"
            stroke="#006341"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />

          {/* Right Red Channel */}
          <motion.path
            d="M 185 278 L 222 237 L 202 214 L 235 181 L 202 146 L 275 181 L 185 278 Z"
            stroke="#a6192e"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />
          {/* Parallel shadow / details for Red Channel */}
          <motion.path
            d="M 185 258 L 210 230 L 195 214 L 218 190"
            stroke="#a6192e"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />

          {/* Centered vertex joint anchor */}
          <circle cx="185" cy="278" r="6" fill="#006341" />
        </svg>
      </div>

      {/* Brand Text below */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-4 text-center"
      >
        <span 
          className="text-2xl md:text-3xl font-bold tracking-[0.25em] text-[#006341] dark:text-[#008f5d] font-serif"
          style={{ fontFamily: "'Playfair Display', serif, system-ui" }}
        >
          ERIC
        </span>
      </motion.div>
    </div>
  );
}
