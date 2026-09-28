import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { QUALITY_PRODUCTS_IMAGES } from '../constants/branding';

const ICE_CREAM_CARD_BG = import.meta.env.VITE_ICE_CREAM_CARD_BG;

const products = [
  { id: 1, name: "TENDER COCONUT", description: "Fresh coconut milk and tender coconut bits come together for a cool, tropical escape in each creamy scoop.", color: "bg-[#CEED68]", bgColor: "bg-[#AECD49]", textColor: "text-[#607A0B]", image: QUALITY_PRODUCTS_IMAGES.TenderCoconut },
  { id: 2, name: "ALPHONSO MANGO", description: "Bursting with the pure pulp of ripe Alphonso mangoes, delivering sunshine sweetness and tropical joy in every scoop.", color: "bg-[#FBDC5E]", bgColor: "bg-[#F8B716]", textColor: "text-[#D69B07]", image: QUALITY_PRODUCTS_IMAGES.AlphansoMango },
  { id: 3, name: "STRAWBERRY", description: "Naturally sweet and tangy strawberries churned into a luscious pink ice cream for a fruity, refreshing treat.", color: "bg-[#FC89AB]", bgColor: "bg-[#FC5A8D]", textColor: "text-[#E0215E]", image: QUALITY_PRODUCTS_IMAGES.StrawBerry },
  { id: 4, name: "BLUEBERRY", description: "A vibrant treat made with real blueberries for a sweet-tart burst of berry freshness in every creamy spoonful.", color: "bg-[#DBBDE3]", bgColor: "bg-[#CDA4DE]", textColor: "text-[#8127A8]", image: QUALITY_PRODUCTS_IMAGES.BlueBerry },
  { id: 5, name: "BELGIAN ALMOND", description: "Luxurious Belgian chocolate meets the crunch of roasted almonds for an irresistible, rich ice cream delight.", color: "bg-[#C7937F]", bgColor: "bg-[#7B4B3A]", textColor: "text-[#592816]", image: QUALITY_PRODUCTS_IMAGES.BelgianAlmond },
  { id: 6, name: "KESAR PISTA", description: "Exotic saffron strands and crunchy pistachios enrich this royal treat, brimming with natural flavors and elegance.", color: "bg-[#D1C53D]", bgColor: "bg-[#726A08]", textColor: "text-[#575218]", image: QUALITY_PRODUCTS_IMAGES.KesarPista },
  { id: 7, name: "CHOCO CHIPS", description: "Classic vanilla ice cream generously loaded with crunchy chocolate chips for that perfect melt-and-crunch combo.", color: "bg-[#F5CDB8]", bgColor: "bg-[#D9AE96]", textColor: "text-[#916954]", image: QUALITY_PRODUCTS_IMAGES.ChocoChips },
  { id: 8, name: "MIXED DRY FRUITS", description: "A luxurious blend of finely chopped nuts and dry fruits swirled into creamy ice cream for texture and royal richness.", color: "bg-[#D95F57]", bgColor: "bg-[#6B1913]", textColor: "text-[#591A15]", image: QUALITY_PRODUCTS_IMAGES.MixedDryTruit },
  { id: 9, name: "LOTUS BISCOFF", description: "A modern indulgence of creamy ice cream blended with caramelized Lotus Biscoff cookies for a unique, spiced crunch.", color: "bg-[#E69747]", bgColor: "bg-[#A25A12]", textColor: "text-[#6E3D0C]", image: QUALITY_PRODUCTS_IMAGES.LotusBiscuf },
];


const QualityProducts = () => {
  return (
    <div className="w-full bg-[#FDF6ED] flex flex-col items-center justify-center">
      <div
        className="w-full bg-no-repeat bg-cover bg-center"
        style={{
          fontFamily: "Poppins, sans-serif",
          backgroundImage: `url(${ICE_CREAM_CARD_BG})`,
        }}
      >
        <div className="max-w-7xl mx-auto md:px-30 py-4 md:py-8 md:space-y-10">
          <h2 className="text-xl md:text-[48px] text-center text-black font-bold">
            QUALITY PRODUCTS
          </h2>
          <div className="text-center max-w-7xl mx-auto text-black px-4">
            <h2 className="font-bold mb-1 text-md md:text-[32px] mt-2">
              The flavor you need, the consistency you want—ice cream!
            </h2>
            <p className="text-sm md:text-md">
              Our products are so fresh that it is just manufactured to serve you.
              As we always know that the people who are health conscious and are
              also more conscious about the store, so as our outlets are well
              designed with state-of-the-art looks and maintained hygienically to
              make you feel more comfort and royal.
            </p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            effect="fade" // 👈 Enabled fade effect
            fadeEffect={{ crossFade: true }}
            // pagination={{ clickable: true }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            loop={true}
            slidesPerView={1}
            spaceBetween={4}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 2,
                slidesPerGroup: 2,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 2,
                slidesPerGroup: 3,
              },
            }}
          >
            {products.map((item) => (
              <SwiperSlide key={item.id}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -8 }}
                  transition={{ type: "spring", stiffness: 150, damping: 15 }}
                  className="flex flex-col items-center max-w-[300px] w-full mx-auto pt-30 md:pt-40 pb-10 relative"
                >
                  <div
                    className={`flex items-center justify-center p-10 rounded-full absolute top-18 md:top-26 h-50 w-50 object-contain ${item.bgColor}`}
                  ></div>

                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="absolute top-4 md:top-10 md:h-[250px] md:w-[250px] h-[230px] w-[230px] object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />

                  <div
                    className={`rounded-3xl pt-16 pb-6 px-8 md:px-8 flex flex-col items-center justify-between text-center ${item.color} h-[360px]`}
                  >
                    <h2
                      className={`text-lg md:text-xl font-bold mb-2 mt-24 ${item.textColor}`}
                    >
                      {item.name}
                    </h2>
                    <p className="text-sm md:text-md text-[#FFF] mb-4">
                      {item.description}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                      className="p-3 rounded-full bg-white shadow-md hover:bg-gray-200 transition"
                    >
                      <FaArrowRight className="text-black text-sm md:text-base" />
                    </motion.button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default QualityProducts;



