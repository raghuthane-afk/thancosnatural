import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BANNER_IMAGES } from "../constants/branding";

const slides = [
    { bgImage: BANNER_IMAGES.Banner4, title: "BEST ICE CREAM BRAND OF BENGALORE - 2025", description: "Recognised By BangloreMirror & Vijay Vani", year: "SINCE 2006" },
    { bg: "#d5f394", edge: "#8bac36", title: "REFRESHING", textColor: "text-[#5b821f]", image: BANNER_IMAGES.Tender },
    { bg: "#fff1cd", edge: "#f1b824", title: "TROPICAL", textColor: "text-[#d7751f]", image: BANNER_IMAGES.Mango },
    { bg: "#d5f394", edge: "#8bac36", textColor: "text-[#6f853aff]", title: "SITAPHAL", image: BANNER_IMAGES.Sitaphal },
    // { bg: "#d5f394", edge: "#8bac36", textColor: "text-[#6f853aff]", title: "DREAMY", image: BANNER_IMAGES.Sitaphal },
    { bg: "#da9393", edge: "#3a1716", textColor: "text-[#572d2bff]", title: "CREAMY", image: BANNER_IMAGES.Dark },
    { bg: "#fecba7", edge: "#ce7739", title: "CRUNCHY", textColor: "text-[#9c4c2b]", image: BANNER_IMAGES.Butter },
];

export default function Banner() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const currentSlide = slides[index];

    return (
        <div className="relative w-full md:h-[600px] h-50 font-poppins overflow-hidden flex items-center justify-center">
            {/* Bottom-right badge */}
            <div className="absolute bottom-2 md:bottom-4 right-2 md:right-4 z-30 flex items-center px-2 py-1 text-[10px] sm:text-xs md:text-sm lg:text-base font-bold tracking-wide text-black/80 md:text-black pointer-events-none select-none whitespace-nowrap">
                PRODUCT OF NAMMA
                <img src={BANNER_IMAGES.Bengaluru} className="w-14 md:w-22 ml-2" alt="Bengaluru" />
            </div>

            {/* Background */}
            <motion.div
                key={`bg-${index}`}
                className="absolute inset-0 z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={
                    currentSlide.bgImage
                        ? {
                            backgroundImage: `url(${currentSlide.bgImage})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }
                        : {
                            background: `radial-gradient(circle at center, ${currentSlide.bg} 30%, ${currentSlide.edge} 100%)`,
                        }
                }
            />

            {slides.map((slide, i) => (
                <motion.div
                    key={i}
                    className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-700 ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                    animate={{ x: i === index ? 0 : 100, opacity: i === index ? 1 : 0 }}
                    transition={{ duration: 1 }}
                >
                    {slide.bgImage ? (
                        <div className="absolute inset-0 flex flex-col justify-center items-center px-4 text-center">
                            <img
                                loading="lazy"
                                src={BANNER_IMAGES.Text}
                                alt="Banner Text"
                                className="w-[50%] max-w-[500px] md:max-w-[600px] drop-shadow-xl top-8 md:top-20 absolute"
                            />
                            <p className="absolute bottom-14 md:bottom-46 text-white text-xs md:text-2xl font-medium drop-shadow">
                                Recognised By Bangalore Mirror & Vijay Vani
                            </p>
                            <div className="absolute bottom-2 md:bottom-6 text-lg md:text-6xl font-semibold px-6 py-2 rounded tracking-widest drop-shadow-md text-white">
                                SINCE 2006
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="absolute z-10 text-center">
                                <h1
                                    className={`text-[40px] md:text-[140px] lg:text-[160px] font-extrabold tracking-wider opacity-30 ${slide.textColor}`}
                                    style={{
                                        fontFamily:
                                            "'Arial Rounded MT Bold', 'Arial Rounded', Arial, sans-serif",
                                    }}
                                >
                                    {slide.title}
                                </h1>
                            </div>
                            <img
                                loading="lazy"
                                src={slide.image}
                                alt={slide.title}
                                className="relative w-full h-[80%] object-contain z-20"
                            />
                        </>
                    )}
                </motion.div>
            ))}

        </div>
    );
}
