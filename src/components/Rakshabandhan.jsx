import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "raksha_banner_seen_at";
const DURATION_DAYS = 2;

export default function RakshaBandhanBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const lastSeen = localStorage.getItem(STORAGE_KEY);

    if (!lastSeen) {
      // First time: show and store timestamp
      localStorage.setItem(STORAGE_KEY, new Date().toISOString());
      setVisible(true);
    } else {
      const lastSeenDate = new Date(lastSeen);
      const now = new Date();
      const diffInDays = (now - lastSeenDate) / (1000 * 60 * 60 * 24);

      if (diffInDays < DURATION_DAYS) {
        setVisible(true);
      }
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    localStorage.setItem(STORAGE_KEY, new Date().toISOString());
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full z-40 px-2 md:px-4 py-4"
      >
        <div className="relative rounded overflow-hidden shadow-lg h-full">
          <img
            src="/assets/images/Rakshabandhanpost.webp"
            alt="Raksha Bandhan Banner"
            className="w-full h-full object-cover rounded"
          />

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-1 md:top-3 right-1 md:right-3 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 hover:text-red-500 rounded-full p-1 shadow-md transition"
            title="Close"
          >
            <IoMdClose size={20} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
