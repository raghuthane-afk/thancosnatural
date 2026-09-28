const Brouchure = import.meta.env.VITE_BROUCHURE;

const ThancosBrouchure = () => {
  return (
    <section className="relative bg-[#FEF9E7] py-10 px-4 md:px-6">
      {/* Decorative Line Element */}
      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-yellow-400 rounded-full"></div>

      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-4xl mt-6 font-extrabold text-gray-900 mb-4 leading-tight">
          Download Thanco's Brochure
        </h2>

        <p className="text-gray-700 text-md md:text-lg mb-8 md:px-4">
          Our official brochure gives you an inside look at Thanco’s natural ice cream journey,
          franchise potential, and why we’re loved across India. Professionally crafted, beautifully designed.
        </p>

        <a
          href={Brouchure}
          download
          target="_blank"
          className="inline-block px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-white text-lg font-semibold rounded-lg shadow-md transition"
        >
          📥 Download Now (PDF)
        </a>
      </div>
    </section>
  );
};

export default ThancosBrouchure;
