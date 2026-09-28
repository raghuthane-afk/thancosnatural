import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CiCircleChevDown, CiCircleChevUp } from "react-icons/ci";

export default function FranchiseFAQ({faqData}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 font-sans">
      <h2 className="text-2xl md:text-3xl font-bold text-start mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border-b border-gray-300 pb-3">
            <button
              onClick={() => toggleIndex(index)}
              className="w-full flex text-gray-800 justify-between items-center text-left text-md md:text-lg font-medium hover:text-primary transition"
            >
              <span>{item.question}</span>
              <span className="text-lg md:text-xl">{openIndex === index ? <CiCircleChevUp size={20} /> : <CiCircleChevDown size={20} /> }</span>
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden mt-2 text-sm md:text-md text-gray-700 whitespace-pre-line text-base"
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
