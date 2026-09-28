import { FaCheck } from "react-icons/fa";
import VisionMission from "./VisionMission";


const OurStory = ({Banner}) => {
  return (
  <section className="w-full mx-auto pb-4">
            {/* Banner Image */}
      <div className="flex justify-center mb-6 md:mb-10">
        <img
          src={Banner}
          alt="Thanco's Story Banner"
          className="w-full object-contain shadow-md"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-4xl font-bold text-left text-green-700 mb-6">
          Thanco’s Natural Ice Creams – Scoop of Purity, Taste of Tradition
        </h2>

        <p className="text-left text-sm md:text-lg mb-4">
          In the bustling streets of India, amidst a sea of synthetic flavors and artificial additives, a simple idea was born — to bring back the joy of real, natural ice creams. <br />
          Thus began our journey in 2006, with a single outlet and a single promise: serve ice creams the way nature intended.
        </p>

        <p className="text-left text-sm md:text-lg mb-4">
          What started as a humble beginning quickly grew into a nationwide love affair. <br />
          Today, <strong>Thanco’s Natural Ice Creams</strong> stands proud with over <strong>100 outlets across India</strong> — from cozy neighborhoods to elite schools and buzzing urban hubs.
        </p>

        <p className="text-left text-sm md:text-lg mb-4">
          We craft our ice creams with <strong className="text-green-700">farm-fresh fruits, pure milk, and zero artificial colors or preservatives</strong>. Every scoop is churned with care, commitment, and a whole lot of heart.
        </p>

        <p className="text-left text-sm md:text-lg mb-4">
          But for us, it’s more than just ice cream. It’s about moments — a father sharing a scoop with his daughter, friends laughing over filter coffee and sundaes, a couple discovering Belgian chocolate swirls on their first date. These moments inspire us to keep innovating while staying rooted in nature’s goodness.
        </p>

        <p className="text-left text-sm md:text-lg mb-4">
          At <strong>Thanco’s</strong>, every flavor tells a story. From classics like <strong>Tender Coconut</strong> and <strong>Sitaphal</strong> to bold twists like <strong>Lotus Biscoff</strong> and <strong>Kala Jamun Sorbet</strong>, there’s something for every soul.
        </p>

        <VisionMission />

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-start md:justify-between gap-6">
          <div className="flex items-center text-sm md:text-lg text-green-700 font-semibold">
            <FaCheck className="mr-2 text-green-500" /> PURE INGREDIENTS
          </div>
          <div className="flex items-center text-sm md:text-lg text-green-700 font-semibold">
            <FaCheck className="mr-2 text-green-500" /> HONEST RECIPES
          </div>
          <div className="flex items-center text-sm md:text-lg text-green-700 font-semibold">
            <FaCheck className="mr-2 text-green-500" /> A LOVE FOR SIMPLICITY
          </div>
        </div>

        <p className="mt-8 text-left text-sm md:text-base text-gray-700 italic">
          Join us. Taste nature, one scoop at a time.
        </p>
      </div>
    </section>
  );
};

export default OurStory;
