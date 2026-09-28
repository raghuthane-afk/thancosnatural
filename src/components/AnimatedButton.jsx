import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AnimatedLinkButton({
  to = "/",
  label = "Click me",
  className = "",
  hoverScale = 1.05,
}) {
  return (
    <motion.div whileHover={{ scale: hoverScale }} className="z-10 mt-10">
      <Link to={to}>
        <button
          className={`bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded shadow-md transition duration-300 ${className}`}
        >
          {label}
        </button>
      </Link>
    </motion.div>
  );
}
