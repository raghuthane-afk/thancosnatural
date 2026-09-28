
import Banner from "../components/Banner";
import QualityProducts from "../components/QualityProducts";
import Flavors from "../components/Flavors";
import Awards from "../components/Awards";
import WhyChoosUs from "../components/WhyChooseUs";
import Suggestion from "../components/Suggestion";
import Testimonials from "../components/Testimonials";
import RakshaBandhanPopup from "../components/Rakshabandhan";
import { useState } from "react";
import ReelSection from "../components/WeAreEveryWhere";




export default function Home() {
   const [showPopup, setShowPopup] = useState(true);

  return (
    <div className="font-sans  text-green-900 min-h-screen overflow-hidden">

       {/* <RakshaBandhanPopup
        show={showPopup}
        onClose={() => setShowPopup(false)}
        videoUrl="https://your-cdn.com/videos/raksha_reel.mp4"
      /> */}

      {/* Banner Section  */}
      <Banner />

      {/* Ice Cream Cards Section */}
      <QualityProducts />

      {/*  Awards */}
      <Awards />

      {/* Flavars Section */}
      <Flavors />

      <ReelSection />

      {/* Why Choos Us  */}
      <WhyChoosUs />

      {/* Suggest Form */}
      <Suggestion />

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}

