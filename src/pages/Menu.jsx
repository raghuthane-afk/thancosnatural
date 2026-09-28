import { MENU_IMAGES } from '../constants/branding';
import { motion } from 'framer-motion';

export default function Menu() {
  const menuData = [
    { id: 2, image: MENU_IMAGES.Menu2 },
    { id: 3, image: MENU_IMAGES.Menu3 },
    { id: 4, image: MENU_IMAGES.Menu4 },
    { id: 5, image: MENU_IMAGES.Menu5 },
    { id: 6, image: MENU_IMAGES.Menu6 },
    { id: 7, image: MENU_IMAGES.Menu7 },
    { id: 8, image: MENU_IMAGES.Menu8 },
    { id: 9, image: MENU_IMAGES.Menu9 },
    { id: 10, image: MENU_IMAGES.Menu10 },
    { id: 11, image: MENU_IMAGES.Menu11 },
    { id: 12, image: MENU_IMAGES.Menu12 },
    { id: 13, image: MENU_IMAGES.Menu13 },
    { id: 14, image: MENU_IMAGES.Menu14 },
    { id: 15, image: MENU_IMAGES.Menu15 },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="py-8 md:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-2xl sm:text-4xl font-extrabold text-gray-800 mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          OUR DELICIOUS MENU
        </motion.h2>

        <motion.div
          className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {menuData.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white shadow hover:shadow-lg overflow-hidden cursor-pointer rounded-lg"
              whileHover={{ scale: 1.02 }}
            >
              <img
                loading="lazy"
                src={item.image}
                alt={`Menu item ${item.id}`}
                className="w-full h-full object-cover object-center transition duration-500"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
