// export default Flavors;
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FLAVOR_IMAGES } from "../constants/branding";
import AnimatedLinkButton from "./AnimatedButton";

const flavors = [
  { id: 1, img: FLAVOR_IMAGES.TenderCoconut, title: "Tender Coconut", description: "Dive into the refreshing taste of tropical paradise with our Tender Coconut ice cream. Made from fresh coconut water and tender coconut flesh, it offers a subtle sweetness and delicate texture that’s pure, natural indulgence.", aos: "fade-down", bg: "bg-green-100", direction: "top" },
  { id: 2, img: FLAVOR_IMAGES.Mango_Flavar, title: "Mango", description: "Experience summer all year round with our Mango ice cream. Crafted from juicy Alphonso mangoes, each scoop bursts with vibrant color, rich fruitiness, and an irresistibly creamy texture that leaves you craving more.", aos: "fade-left", bg: "bg-yellow-100", direction: "right" },
  { id: 3, img: FLAVOR_IMAGES.Sitaphal, title: "Sitaphal (Custard Apple)", description: "A truly unique delight, our Sitaphal ice cream captures the delicate, sweet flavors of custard apple. Its creamy, slightly grainy texture and natural fruitiness make it a favorite among those who love exotic tastes.", aos: "fade-up", bg: "bg-green-200", direction: "bottom" },
  { id: 4, img: FLAVOR_IMAGES.DarkChocolate, title: "Dark Chocolate", description: "For the true chocolate lover, our Dark Chocolate ice cream is intensely rich, with a luxurious bitterness balanced by velvety smoothness. Each spoonful is pure cocoa indulgence, perfect for satisfying deep chocolate cravings.", aos: "fade-right", bg: "bg-green-100", direction: "left" },
  { id: 5, img: FLAVOR_IMAGES.ChocoChips, title: "Choco Chips", description: "Classic yet always irresistible, our Choco Chips ice cream combines silky vanilla creaminess with generous chunks of chocolate chips, delivering bursts of crunch and chocolatey goodness in every bite.", aos: "fade-down", direction: "top" },
  { id: 6, img: FLAVOR_IMAGES.Lychee, title: "Lychee", description: "Exotic and refreshingly sweet, our Lychee ice cream embodies the delicate floral aroma and juicy flavor of real lychee fruit. Its light, fragrant taste and creamy texture make it a sophisticated tropical treat.", aos: "fade-left", bg: "bg-pink-100", direction: "right" },
  { id: 7, img: FLAVOR_IMAGES.MixedDryFruit, title: "Mixed Dry Fruit", description: "Indulge in the royal richness of our Mixed Dry Fruit ice cream, packed with crunchy, aromatic bits of cashews, almonds, pistachios, and raisins. It’s a perfect blend of creamy sweetness and nutty textures.", aos: "fade-up", bg: "bg-orange-100", direction: "bottom" },
  { id: 8, img: FLAVOR_IMAGES.RoastedAlmond, title: "Roasted Almond", description: "Experience pure luxury with our Roasted Almond ice cream. Toasted almonds add a delightful crunch and deep nutty aroma to a smooth, creamy base, creating a sophisticated treat for almond enthusiasts.", aos: "fade-right", bg: "bg-pink-100", direction: "left" },
];


const getAnimationVariants = (direction) => {
  switch (direction) {
    case "top":
      return {
        hidden: { y: "-100%" },
        visible: { y: 0 },
      };
    case "bottom":
      return {
        hidden: { y: "100%" },
        visible: { y: 0 },
      };
    case "left":
      return {
        hidden: { x: "-100%" },
        visible: { x: 0 },
      };
    case "right":
      return {
        hidden: { x: "100%" },
        visible: { x: 0 },
      };
    default:
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };
  }
};

const Flavors = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="bg-[#fff8f0] w-full py-10 px-4 font-[Poppins,sans-serif]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2 text-black">FLAVORS</h2>
        <p className="font-semibold text-black mb-4">
          Thanco’s Naturals have many variety of flavors.
        </p>
        <p className="text-gray-600 mb-10 text-sm md:text-md">
          The ice cream you eat is so fresh that it is just manufactured to
          serve you fresh. As we know the people who are health conscious are
          also more conscious about the store, so our outlets are well designed
          with state-of-art looks and maintained hygienically...
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {flavors.map((item) => {
            const variants = getAnimationVariants(item.direction);
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                className="relative overflow-hidden rounded shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onMouseEnter={() => setActiveId(item.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <img
                  loading="lazy"
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

                <motion.div
                  initial="hidden"
                  animate={isActive ? "visible" : "hidden"}
                  variants={variants}
                  transition={{ duration: 0.4 }}
                  className="absolute top-0 left-0 w-full h-full bg-black/70 flex flex-col justify-center items-center text-white px-3"
                >
                  <h3 className="text-[12px] md:text-xl font-bold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[10px] md:text-sm text-center">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <AnimatedLinkButton
          to="/our-menu"
          label=" See all Flavors →"
        />
      </div>
    </div>
  );
};

export default Flavors;
