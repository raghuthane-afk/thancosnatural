import OurStory from "../components/OurStory";
import FaceBehindBrand from "../components/FaceBehindBrand";

import { ABOUT_IMAGES } from '../constants/branding';

export default function AboutUs() {
  return (
    <div>
      {/* Our Story Section  */}
      <OurStory Banner={ABOUT_IMAGES.Banner}/>

      {/* Face Behind Brand Section  */}
      <FaceBehindBrand Founder={ABOUT_IMAGES.Founder}/>
    </div>
  );
}
