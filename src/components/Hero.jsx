import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const texts = ["UI/UX Design", "Web Development", "Troubleshooting"];
  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center text-center h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-8 overflow-hidden transition-colors duration-300">
      <motion.div
        className="relative mb-8"
        initial={{ y: -20 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <svg width="220" height="160" viewBox="0 0 220 160" className="mx-auto">
          <rect
            x="20"
            y="20"
            width="180"
            height="100"
            rx="10"
            fill="#1E293B"
            stroke="#60A5FA"
            strokeWidth="4"
          />
          <rect x="30" y="30" width="160" height="80" rx="5" fill="#0F172A" />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            fill="#22D3EE"
            fontSize="14"
            fontWeight="bold"
          >
            {texts[currentText]}
          </text>
          <rect x="10" y="125" width="200" height="15" rx="3" fill="#334155" />
        </svg>
      </motion.div>

      {/* Teks Hero */}
      {/* --- PERUBAHAN DI SINI --- */}
      <h2 className="text-5xl font-extrabold mb-6 text-blue-600 dark:text-blue-400 relative z-10">
        Kami Bangun Website Impianmu
      </h2>
      {/* --- PERUBAHAN DI SINI --- */}
      <p className="text-lg max-w-2xl text-gray-600 dark:text-gray-300 mb-8 relative z-10">
        AstroNova adalah startup IT yang berfokus pada pengembangan website modern dan desain UI/UX yang memikat.
        Kami membantu bisnis Anda menciptakan pengalaman digital yang tak terlupakan.
      </p>

      {/* Tombol */}
      <div className="space-x-4 relative z-10">
        <a
          href="#services"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transform transition active:scale-95"
        >
          Lihat Layanan Kami
        </a>
        {/* --- PERUBAHAN DI SINI --- */}
        <a
          href="#contact"
          className="px-6 py-3 bg-transparent border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white rounded-lg font-semibold transform transition active:scale-95"
        >
          Hubungi Kami
        </a>
      </div>
    </section>
  );
}
