

export default function FaceBehindBrand({Founder}) {
  return (
    <section className="py-6 md:py-10 w-full mx-auto bg-[#FDF6ED]">
      <div className="grid max-w-7xl px-4 mx-auto md:grid-cols-2 gap-10 items-center">
        {/* Left - Image */}
        <div className="flex w-full flex-col justify-center md:justify-start">
          <div className="w-full bg-pink-500 md:pl-20 ">
            <img
              loading="lazy"
              src={Founder}
              alt="Mr. Raghavendra K. Thane"
              className="w-full object-cover shadow-md"
            />

          </div>
          <p className="text-center text-gray-700 mt-4 font-bold">
            Mr. Raghavendra K. Thane
          </p>
        </div>

        {/* Right - Text */}
        <div>
          <h2 className="text-xl md:text-3xl font-extrabold text-gray-800 uppercase tracking-wide mb-4">
            The Face Behind the Brand
          </h2>

          <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-4">
            The driving force behind our success is Mr. Raghavendra K. Thane, whose vision and determination
            have transformed nature’s finest gifts into delightful natural ice creams enjoyed by people across India.
            With remarkable business foresight, he has not only established Thanco’s as a leading brand but has also
            generated employment and created entrepreneurial opportunities for countless young talents, making him
            an inspiration for aspiring entrepreneurs. Mr. Thane’s innovative thinking and strategic approach have
            reshaped the ice cream industry, motivating many business owners to reimagine and redefine their paths to success.
          </p>

          <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-4">
            Thanco’s Natural Ice Cream is proud to be the only company from Bangalore supplying ice cream to global
            destinations using state-of-the-art technology. Our factory in Bangalore enables us to supply products
            nationwide, supported by specialized cold-storage logistics, ensuring that our products reach customers
            fresh, as if they were just manufactured for you.
          </p>

          <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
            We also understand that health-conscious people are equally concerned about hygiene. That’s why our outlets
            are beautifully designed with modern aesthetics and maintained to the highest hygiene standards, giving you
            a comfortable and royal experience.
          </p>
        </div>
      </div>
    </section>
  );
}
