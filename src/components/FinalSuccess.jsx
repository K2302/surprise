import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function FinalSuccess() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center max-w-lg w-full bg-white p-10 md:p-14 rounded-3xl shadow-sm border border-[#f0ede6] relative overflow-hidden"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="mb-8 text-accentRose"
      >
        <Heart size={48} strokeWidth={1.5} />
      </motion.div>

      <h2 className="text-3xl font-medium text-textPrimary mb-8">
        Good choice.
      </h2>

      <div className="space-y-3 mb-10 text-lg font-light text-gray-700">
        <p>I will plan something nice.</p>
        <p>You just bring your smile.</p>
      </div>

      <div className="w-16 h-[1px] bg-[#e5e0d8] mb-8"></div>

      <h3 className="text-xl font-medium text-textPrimary mb-12">
        Coffee first, dinner after?
      </h3>

      <div className="space-y-2 mt-auto pt-8">
        <p className="text-gray-500 font-medium tracking-wide">
          Cảm ơn chị vì đã xuất hiện trong cuộc sống của em.
        </p>
        <p className="text-gray-400 italic text-sm">
          Thank you for appearing in my life.
        </p>
      </div>
    </motion.div>
  );
}
