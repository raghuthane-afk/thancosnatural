import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";

// Images (adjust imports as per your setup)
const Award1 = import.meta.env.VITE_AWARD1;
const Award2 = import.meta.env.VITE_AWARD2;
const Award3 = import.meta.env.VITE_AWARD3;

const awards = [
  {
    id: 1,
    name: "Thanco's Success Story",
    description:
      "Celebrating exceptional quality, innovation, and customer delight in the Indian dessert scene.",
    image: Award1,
  },
  {
    id: 2,
    name: "Best Customer Experience – Awards 2024",
    description:
      "Awarded for unforgettable customer experiences and high service excellence across all outlets.",
    image: Award2,
  },
  {
    id: 3,
    name: "Most Promising Franchise Brand – 2024",
    description:
      "Endorsed by food industry legends, Thanco's franchise growth has been recognized as top-tier.",
    image: Award3,
  },
];

const AwardsSection = () => {
  const [selectedAward, setSelectedAward] = useState(null);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (selectedAward) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [selectedAward]);

  return (
    <section className="w-full py-10 px-4 md:px-6 bg-[#FEF6DD]" style={{ fontFamily: "Poppins, sans-serif" }}>
      <motion.div
        className="relative max-w-6xl mx-auto text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-12 tracking-tight">
          OUR AWARDS & RECOGNITION
        </h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          spaceBetween={30}
          loop
          className="w-full"
        >
          {awards.map((award, i) => (
            <SwiperSlide key={award.id} className="flex items-stretch h-full border border-gray-300">
              <motion.div
                className="flex flex-col justify-between bg-white p-4 md:p-6 text-gray-800 border border-gray-200 shadow-md w-full h-full md:min-h-[370px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={award.image}
                    alt={award.name}
                    onClick={() => setSelectedAward(award)}
                    className="cursor-pointer w-full max-w-[220px] h-auto rounded border-2 border-yellow-500 shadow-md transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between text-center">
                  <h3 className="text-lg md:text-xl font-semibold text-yellow-600 mb-3">
                    {award.name}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">{award.description}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Modal Popup */}
      <AnimatePresence>
  {selectedAward && (
    <motion.div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedAward(null)}
      aria-modal="true"
      role="dialog"
    >
      <motion.div
        className="relative bg-white w-full max-w-2xl max-h-[90vh] p-4 md:p-6 rounded-xl shadow-xl flex flex-col items-center overflow-y-auto"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-5 text-2xl font-bold text-gray-500 hover:text-black z-10"
          onClick={() => setSelectedAward(null)}
          aria-label="Close popup"
        >
          &times;
        </button>

        {/* Centered Image */}
        <img
          loading="lazy"
          src={selectedAward.image}
          alt={selectedAward.name}
          className="max-h-[60vh] w-auto object-contain mb-6 mx-auto"
        />

        {/* Text Content */}
        <h3 className="text-lg md:text-xl font-bold text-yellow-600 mb-2 text-center">
          {selectedAward.name}
        </h3>
        <p className="text-sm md:text-base text-gray-700 text-center px-2">
          {selectedAward.description}
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


    </section>
  );
};

export default AwardsSection;
