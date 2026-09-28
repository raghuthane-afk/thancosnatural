import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { LOGOS } from "../constants/branding";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: <IoHomeOutline size={22} />, path: "/" },
  { label: "About Us", path: "/about-us" },
  { label: "Menu", path: "/our-menu" },
  { label: "Franchise Enquiry", path: "/franchise-enquiry" },
  { label: "Locate Us", path: "/our-stores" },
  { label: "Gallery", path: "/our-gallery" },
  { label: "Contact us", path: "/contact-us" },
  { label: "Blogs", path: "/blogs" },
  { label: "Franchise Updates", path: "/franchise-updates" },
  { label: "Order Now", path: "https://shop.thancosnatural.com" },

];

const socialLinks = [
  {
    icon: LOGOS.instagram,
    label: "Instagram",
    url: "https://www.instagram.com/thancos_natural_official/",
  },
  {
    icon: LOGOS.facebook,
    label: "Facebook",
    url: "https://www.facebook.com/ThancoNaturaIcecream",
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowHeader(currentScrollY < lastScrollY || currentScrollY < 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Animated Header */}
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: showHeader ? 10 : 20 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${lastScrollY > 0 ? "bg-white shadow-md rounded-full" : "bg-white"
          }`}
      >
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-1">
          {/* Logo */}
          <Link to="/">
            <img src={LOGOS.logo} alt="Logo" className="w-20 md:w-28" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-black focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-6 text-black font-medium">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`text-[16px] hover:text-green-600 transition-all duration-200 ${path==='https://shop.thancosnatural.com' ? 'bg-orange-400 rounded-xl py-2 text-white hover:text-black-600 px-4' :'' } ${location.pathname === path
                    ? "text-green-600 font-semibold border-b border-green-600"
                    : ""
                    }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          {/* <div className="hidden md:flex space-x-4">
            {socialLinks.map(({ icon, label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <img src={icon} alt={label} className="w-6 h-auto" />
              </a>
            ))}
          </div> */}
        </nav>
      </motion.header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 w-full h-screen z-50 flex flex-col items-center gap-6 px-4 py-6 bg-green-100/80 backdrop-blur-md overflow-y-auto"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-4 text-3xl font-bold text-gray-800 hover:text-red-500"
              aria-label="Close Menu"
            >
              &times;
            </button>

            <div className="mt-12 flex flex-col gap-4 items-center">
              {navLinks.map(({ label, path }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className="text-black text-[16px] hover:text-green-600"
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="flex space-x-4 pt-6">
              {socialLinks.map(({ icon, label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform"
                >
                  <img src={icon} alt={label} className="w-8 h-auto" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;