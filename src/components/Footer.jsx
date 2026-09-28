import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLeaf
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

import { Link } from 'react-router-dom';
import { LOGOS } from '../constants/branding';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10 px-4 md:px-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Branding */}
        <div className="flex flex-col space-y-4">
          <Link to="/" className="w-32">
            <img src={LOGOS.logo} alt="Thanco's Logo" loading="lazy" className="w-full h-auto" />
          </Link>
          <p className="text-gray-300 text-sm">
            Freshly handcrafted natural ice creams—made with passion, purity, and purpose.
          </p>
          <p className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
            <FaLeaf size={16} /> 100% Natural • Zero Preservatives
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
            <li><Link to="/our-menu" className="hover:text-white">Our Menu</Link></li>
            <li><Link to="/franchise-enquiry" className="hover:text-white">Franchise Enquiry</Link></li>
            <li><Link to="/our-stores" className="hover:text-white">Locate Us</Link></li>
            <li><Link to="/contact-us" className="hover:text-white">Contact Us</Link></li>
            <li><Link to="/quickorder-upload" className="hover:text-white">Admin Access</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-start gap-2"><FaPhoneAlt size={16} /> +91-9916502035</li>
            <li className="flex items-start gap-2"><MdEmail size={16} /> director@thancosnatural.com</li>
            <li className="flex items-start gap-2">
              <div> <FaMapMarkerAlt size={16} /></div>
              Thanco Natural Foods Pvt. Ltd. <br></br> 1052/20, Mehta Industrial Estate, Gokul 1st Stg, Triveni Main Road, Bengaluru 560054
            </li>
          </ul>
        </div>

        {/* Social & Subscribe */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Follow & Subscribe</h3>
          <p className="text-gray-300 mb-4 text-sm">Connect with us for updates & stories</p>

          <div className="flex space-x-4 mb-6 text-yellow-400">
            <a href="https://www.facebook.com/share/1Fuva3pdMv/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img src={LOGOS.facebook} alt="Facebook" className="w-8 h-auto" />
            </a>
            <a href="https://www.instagram.com/thancos_natural_official/?igsh=dW9nbmtzYXR6NTh2" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img src={LOGOS.instagram} alt="Instagram" className="w-8 h-auto" />
            </a>
          </div>

          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 flex-1 rounded bg-gray-800 placeholder-gray-500 text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-black rounded font-semibold hover:bg-yellow-500 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} Thanco’s Natural Ice Cream. All rights reserved.</p>
        <p className="mt-1">Crafted with 💛 in India</p>
      </div>
    </footer>
  );
}