import React from "react";
import { FaLaptopCode, FaPaintBrush, FaCogs } from "react-icons/fa";

// Data untuk portofolio agar lebih mudah dikelola
const portfolioItems = [
  {
    title: "Z-Fashion (UI/UX)",
    link: "https://figma.com/proto/z-fashion",
    imgSrc: "/z-fashion.png",
    description: "Desain UI/UX aplikasi fashion elegan.",
    titleColor: "text-pink-400",
  },
  {
    title: "Buahnesia (UI/UX)",
    link: "https://figma.com/proto/buahnesia",
    imgSrc: "/Buahnesia.png",
    description: "Desain aplikasi belanja buah yang fresh dan informatif.",
    titleColor: "text-red-400",
  },
  {
    title: "Kedai Kopi (Web)",
    link: "https://imil00.github.io/LandingPage_KedaiKopi/",
    imgSrc: "/kedai.png",
    description: "Website menu kedai kopi dengan desain profesional.",
    titleColor: "text-yellow-300",
  },
  {
    title: "OLX Clone (Web)",
    link: "https://sitohari.github.io/clonning_olx/",
    imgSrc: "/olx.png",
    description: "Situs jual beli mirip OLX dengan tampilan responsif.",
    titleColor: "text-green-400",
  },
];

const Services = () => (
  <section id="services" className="px-6 py-20 bg-gray-50 dark:bg-gray-950 text-center text-gray-800 dark:text-gray-200 transition-colors duration-300">
    <h2 className="text-4xl font-bold mb-12 text-blue-600 dark:text-blue-400">Layanan Kami</h2>

    {/* Bagian Layanan (tidak berubah) */}
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {[
        { icon: <FaLaptopCode className="text-5xl text-blue-500 mb-6 mx-auto" />, title: "Web Development", desc: "Pengembangan website modern yang responsif, cepat, dan aman sesuai kebutuhan bisnis Anda." },
        { icon: <FaPaintBrush className="text-5xl text-pink-500 dark:text-pink-400 mb-6 mx-auto" />, title: "UI/UX Design", desc: "Desain antarmuka yang memikat dan pengalaman pengguna yang intuitif untuk meningkatkan keterlibatan." },
        { icon: <FaCogs className="text-5xl text-green-500 dark:text-green-400 mb-6 mx-auto" />, title: "Maintenance & Support", desc: "Layanan pemeliharaan berkelanjutan, optimasi performa, dan dukungan teknis untuk menjaga website Anda tetap unggul." }
      ].map((service, idx) => (
        <div key={idx} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 hover:scale-105 active:scale-95 transition duration-300">
          {service.icon}
          <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{service.title}</h3>
          <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
        </div>
      ))}
    </div>

    {/* --- PERUBAHAN DI BAGIAN PORTOFOLIO --- */}
    <h3 className="text-3xl font-bold mt-20 mb-8 text-blue-600 dark:text-blue-400">Portofolio</h3>
    <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
      {portfolioItems.map((item, idx) => (
        // 1. Container utama dengan 'group' untuk mengontrol state hover
        <div key={idx} className="relative group rounded-xl overflow-hidden shadow-lg">
          <a href={item.link} target="_blank" rel="noopener noreferrer">
            {/* 2. Gambar akan sedikit membesar saat di-hover */}
            <img 
              src={item.imgSrc} 
              alt={item.title} 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
            />
            {/* 3. Overlay yang muncul saat di-hover */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 flex flex-col justify-center items-center text-center p-4 transition-all duration-500 ease-in-out">
              {/* 4. Teks yang muncul dan bergerak ke atas */}
              <div className="opacity-0 group-hover:opacity-100 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                <h4 className={`text-2xl font-semibold ${item.titleColor} mb-2`}>{item.title}</h4>
                <p className="text-gray-200 text-sm">{item.description}</p>
              </div>
            </div>
          </a>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
