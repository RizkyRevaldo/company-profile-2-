import React from "react";

const Contact = () => (
  <section id="contact" className="px-6 py-20 bg-gray-50 dark:bg-gray-950 text-center transition-colors duration-300">
    <h2 className="text-4xl font-bold mb-12 text-blue-600 dark:text-blue-400">Hubungi Kami</h2>
    <form className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg space-y-6 transition-colors duration-300">
      <input
        type="text"
        placeholder="Nama Anda"
        className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <input
        type="email"
        placeholder="Email Anda"
        className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <textarea
        placeholder="Pesan Anda"
        rows="5"
        className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transform transition active:scale-95"
      >
        Kirim Pesan
      </button>
    </form>
  </section>
);

export default Contact;
