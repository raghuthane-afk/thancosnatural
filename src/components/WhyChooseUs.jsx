import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LOGOS, STORE_IMAGES } from "../constants/branding";
import AnimatedLinkButton from "./AnimatedButton";

const storeImages = [
  STORE_IMAGES.Store,
  STORE_IMAGES.Store1,
  STORE_IMAGES.Store2,
  STORE_IMAGES.Store3,
  STORE_IMAGES.Store4,
  STORE_IMAGES.Store5,
  STORE_IMAGES.Store6,
];

const WhyChoosUs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % storeImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="bg-[#fff8f0] md:py-10 pt-6 relative overflow-hidden"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          {/* Left - Image Slider */}
          <div className="w-full overflow-hidden relative h-[280px] md:h-96">
            {storeImages.map((img, index) => (
              <motion.img
                key={index}
                src={img}
                alt="Store"
                loading="lazy"
                initial={{ opacity: 0 }}
                animate={{ opacity: index === currentIndex ? 1 : 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full object-cover z-10"
              />
            ))}
          </div>

          {/* Right - Content with animation */}
          <motion.div
            className="relative bg-green-700 text-white p-4 md:p-6 flex flex-col justify-between h-full overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <motion.h3
                className="text-xl md:text-2xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Why to choose us
              </motion.h3>
              <motion.p
                className="text-sm md:text-base leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                At Thanco’s, we believe retailing is the future of the ice cream
                industry. Ice cream parlors perfectly align with modern consumer
                trends, offering customers a delightful way to indulge...
              </motion.p>
            </div>

            {/* <motion.div className="mt-10 z-10" whileHover={{ scale: 1.05 }}>
              <Link to="/franchise-enquiry">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded shadow-md transition duration-300">
                  Know more →
                </button>
              </Link>
            </motion.div> */}
            <AnimatedLinkButton
              to="/franchise-enquiry"
              label="Know more →"
            />

            {/* Animated Background circle */}
            <motion.div
              className="absolute -bottom-26 -right-26 w-60 h-60 rounded-full bg-yellow-400 opacity-50 z-0"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.6 }}
              style={{ transform: "translate(50%, 50%)" }}
            />

            {/* Logo with fade-in */}
            <motion.img
              src={LOGOS.logo}
              loading="lazy"
              alt="Badge"
              className="absolute bottom-4 right-4 w-16 h-16 object-contain z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0], // Jump up and come back down
              }}
              transition={{
                delay: 0.8,
                duration: 1.2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            />

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoosUs;
