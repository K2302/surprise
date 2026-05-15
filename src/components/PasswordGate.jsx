import { useState } from 'react';
import { motion } from 'framer-motion';

const SECRET = "lisha"; // Change this if needed, keeping simple

export default function PasswordGate({ onSuccess }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === SECRET) {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center text-center max-w-sm w-full"
    >
      <h1 className="text-2xl font-medium mb-8 text-textPrimary tracking-wide">
        This page is only for one person.
      </h1>
      <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-4">
        <input
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter the secret word"
          className="w-full px-4 py-3 rounded-2xl bg-white border border-[#e5e0d8] focus:outline-none focus:border-accentRose transition-colors text-center text-lg shadow-sm"
        />
        <div className="h-6">
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accentRose text-sm"
            >
              Almost. Try again.
            </motion.p>
          )}
        </div>
        <button
          type="submit"
          className="px-8 py-3 bg-textPrimary text-bgPrimary rounded-full hover:bg-black transition-colors font-medium"
        >
          Enter
        </button>
      </form>
    </motion.div>
  );
}
