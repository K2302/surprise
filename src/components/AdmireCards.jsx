import { motion } from 'framer-motion';

const cards = [
  {
    title: "Your discipline",
    viTitle: "Sự kỷ luật của chị",
    desc: "I admire how seriously you handle your work and life.",
    viDesc: "Em ngưỡng mộ cách chị luôn nghiêm túc với công việc và cuộc sống."
  },
  {
    title: "Your calm energy",
    viTitle: "Năng lượng bình yên của chị",
    desc: "You have a way of making things feel peaceful.",
    viDesc: "Chị luôn mang lại cảm giác bình yên cho mọi thứ xung quanh."
  },
  {
    title: "Your smile",
    viTitle: "Nụ cười của chị",
    desc: "It changes the mood of the whole moment.",
    viDesc: "Nụ cười ấy có thể thắp sáng cả một khoảnh khắc."
  },
  {
    title: "The way you carry yourself",
    viTitle: "Cách chị thể hiện bản thân",
    desc: "Confident, graceful, and quietly strong.",
    viDesc: "Tự tin, duyên dáng và mạnh mẽ một cách thầm lặng."
  },
  {
    title: "Ordinary moments",
    viTitle: "Những khoảnh khắc bình dị",
    desc: "Somehow, simple conversations with you feel special.",
    viDesc: "Không hiểu sao, những cuộc trò chuyện đơn giản cùng chị lại trở nên thật đặc biệt."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function AdmireCards({ onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center max-w-2xl w-full py-8"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4 w-full mb-12"
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -2, scale: 1.01 }}
            className="bg-white px-6 py-5 rounded-2xl shadow-sm border border-[#f0ede6] flex flex-col gap-1 transition-all"
          >
            <div className="flex flex-col gap-1.5">
              <div>
                <h3 className="font-medium text-textPrimary text-lg">{card.title}</h3>
                <h4 className="text-[13px] font-medium text-accentRose opacity-90">{card.viTitle}</h4>
              </div>
              <div className="mt-1">
                <p className="text-gray-600 font-light text-sm md:text-base leading-relaxed">
                  {card.desc}
                </p>
                <p className="text-gray-400 font-light text-xs md:text-[13px] italic mt-0.5">
                  {card.viDesc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={onNext}
        className="px-8 py-3 bg-textPrimary text-bgPrimary rounded-full hover:bg-black transition-colors font-medium shadow-md"
      >
        Continue
      </motion.button>
    </motion.div>
  );
}
