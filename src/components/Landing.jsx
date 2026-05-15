import { motion } from 'framer-motion';

export default function Landing({ onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center max-w-lg w-full"
    >
      <h1 className="text-3xl md:text-4xl font-semibold mb-6 text-textPrimary tracking-tight">
        I made something small for you.
      </h1>
      <p className="text-lg text-gray-600 mb-12 font-light leading-relaxed">
        A tiny corner of the internet, made only to make you smile.
      </p>
      <button
        onClick={onNext}
        className="px-10 py-4 bg-textPrimary text-bgPrimary rounded-full hover:bg-black transition-transform hover:scale-105 active:scale-95 font-medium shadow-md"
      >
        Open it
      </button>
    </motion.div>
  );
}
