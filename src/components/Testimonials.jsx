
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import { LuIceCreamCone } from "react-icons/lu";


const reviews = [
  {
    id: 1,
    flavor: "Belgian Almond",
    image: <LuIceCreamCone size={60} />,
    text: `Big fans of Thanco's for 8 years!
        Love the Belgian Almond.
        Staff is always friendly and helpful.
        Interested in a franchise opportunity!`,
    name: "Dr. Vinay",
    location: "Bengaluru",
    colorTop: "bg-amber-200",
    colorBottom: "bg-amber-500",
    starColor: "text-pink-500",
  },
  {
    id: 2,
    flavor: "Gudbud",
    image: <LuIceCreamCone size={60} />,
    text: `Loved every scoop!
        Fresh, delicious, and served with a smile.
        Staff, you're as sweet as your name!
        Thanks to Thanco's for the special Banana Sundae treat. 💚`,
    name: "Md. Tasleem Ahmed silbe",
    location: "Mumbai",
    colorTop: "bg-purple-200",
    colorBottom: "bg-purple-500",
    starColor: "text-pink-500",
  },
  {
    id: 3,
    flavor: "Tender Coconut",
    image: <LuIceCreamCone size={60} />,
    text: `Tender Coconut ice cream was amazing!
        The waffle cone was crispy and paired perfectly.
        Loved every bite!
        Special thanks to Staff for the warm, friendly service.🍦`,
    name: "VIMAS S",
    location: "Raipur",
    colorTop: "bg-pink-200",
    colorBottom: "bg-pink-500",
    starColor: "text-pink-500",
  }
];

const Testimonials = () => {
  return (
    <div className="w-full bg-[#fff8f0] font-poppins text-[#3c2317] py-10 px-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-xl md:text-2xl font-semibold mb-4">
          Our ice cream loved by many
        </h2>

        <p className="text-center text-[20px] md:text-[26px] font-semibold mb-10">
          2 Million+{" "}
          <span className="text-[#FFD600] inline-flex ml-2">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </span>
        </p>

        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={4}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 2,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 2,
            },
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="relative max-w-[350px] w-full mx-auto h-[350px] rounded-3xl overflow-hidden">
                {/* Two-tone background */}
                <div className="absolute top-0 left-0 w-full h-full">
                  <div className={`${review.colorTop} h-1/2 w-full`} />
                  <div className={`${review.colorBottom} h-1/2 w-full`} />
                </div>

                {/* Card Content */}
                <div className="relative z-10 flex flex-col items-center justify-end h-full px-5 pb-6">
                  {/* Circle image background */}
                  <div className={`flex items-center justify-center p-10 rounded-full absolute top-0 h-30 w-30 object-contain ${review.colorTop}`}></div>

                  {/* Foreground image */}
                  <div className="absolute top-5 z-index-100">
                    <div className={`flex items-center justify-center p-2 rounded-full absolute -top-2 -left-12 h-24 w-24 object-contain ${review.colorBottom}`}>
                      {review.image}
                    </div>
                  </div>

                  {/* Review content */}
                  <div className="bg-white rounded-4xl pt-16 pb-4 px-4 w-full text-center flex flex-col justify-between h-[260px]">
                    <div>
                      <div className={`flex justify-center mb-2 mt-2 ${review.starColor}`}>
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} size={16} />
                        ))}
                      </div>
                      <p className="text-xs md:text-sm leading-relaxed mb-4">
                        {review.text}
                      </p>
                    </div>
                    <p className="font-bold text-xs md:text-sm">
                      {review.name}, {review.location}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;
