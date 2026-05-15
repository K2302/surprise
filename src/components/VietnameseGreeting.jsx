import { motion } from 'framer-motion';

export default function VietnameseGreeting({ onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center max-w-lg w-full"
    >
      <div className="mb-10 space-y-4">
        <h2 className="text-2xl md:text-3xl font-medium text-textPrimary leading-relaxed">
          Chào chị,<br />
          Em đã làm một điều nhỏ cho chị.
        </h2>
        <div className="w-12 h-[1px] bg-accentGold mx-auto my-6 opacity-50"></div>
        <p className="text-gray-500 italic text-sm md:text-base">
          Hello,<br />
          I made something small for you.
        </p>
      </div>

      <p className="text-lg text-textPrimary mb-12 font-light">
        I hope this makes you smile, even just a little.
      </p>

      <button
        onClick={onNext}
        className="px-8 py-3 border border-[#e5e0d8] text-textPrimary rounded-full hover:bg-white transition-colors shadow-sm"
      >
        Continue
      </button>
    </motion.div>
  );
}
