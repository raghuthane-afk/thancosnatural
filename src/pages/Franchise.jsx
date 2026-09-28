import FranchiseForm from "../components/FranchiseForm";
import ThancosBrouchure from "../components/ThancosBrouchure";
import InvestmentDetails from "../components/InvestmentDetails";
import PartnerNote from "../components/PartnerNote";

import { STORE_MODAL_IMAGES } from '../constants/branding';
import FranchiseFAQ from "../components/FranchiseFAQ";

const faqData = [
  {
    question: "1. Is there a franchise fee?",
    answer:
      "Yes, there is a one-time, non-refundable franchise fee. This fee grants you lifetime access to the brand rights under your selected model.",
  },
  {
    question: "2. Do you charge any royalty or profit share?",
    answer: "No. Thanco’s does not charge any royalty or monthly profit share.",
  },
  {
    question: "3. What is the expected profit margin?",
    answer:
      "Our products have a markup between 70% to 120%, and you can expect a net profit margin of around 30% after all expenses.\n\nFor example:\nIf you achieve ₹10,000 in daily sales, your estimated net profit will be ₹3,000 ±.",
  },
  {
    question: "4. Do you provide the ice creams?",
    answer: "Yes. All ice cream stock will be provided directly by the company.",
  },
  {
    question: "5. Do you provide staff?",
    answer:
      "We recommend hiring staff locally for better operational control. However, if required, we can help provide trained staff — but you’ll need to take care of their stay, food, and offer a competitive salary.",
  },
  {
    question: "6. Do you offer training?",
    answer:
      "Yes. We provide on-site training during your shop’s initial setup phase. Training is offered on a payable basis. You’ll be required to cover:\n• Trainer’s travel expenses\n• Stay and food\n• A daily allowance of ₹1,000\n• Duration: 10–30 days depending on your requirement",
  },
  {
    question: "7. What kind of digital marketing support do you offer?",
    answer:
      "Our in-house digital marketing team provides the following services:\n• 📦 Swiggy & Zomato Tie-up: Menu setup, onboarding, promotions\n• 📱 Instagram & Facebook: Page setup, post creation, targeted campaigns\n• 📍 Google Maps Listing & Reviews: Location setup and reputation management\n• 🌐 Website & E-commerce Portal: Your own branded website and store app\n• 📈 Sales Boost Strategy: Influencer engagement and creative planning\n\nWe aim to support you till you reach ₹10,000 in daily sales. For faster or more aggressive reach, additional marketing costs may apply.",
  },
  {
    question: "8. Who handles delivery?",
    answer:
      "We suggest a tie-up with Rapido or local delivery partners for day-to-day delivery requirements.",
  },
  {
    question: "9. Do I get my own website and app?",
    answer:
      "Yes! We will provide you with your own E-commerce website and app for your individual store.",
  },
  {
    question: "10. How do I get started?",
    answer:
      "We’ll need:\n• Shop pictures and videos\n• A brief about your location\n• Your Google Maps location\n\nSend this via WhatsApp, and our team will guide you through the next steps.\n\n📞 Call: +91 99165 02035\n🌐 Visit: thancosnatural.com\n📍 Franchise Menu: View Menu",
  },
];

export default function Franchise() {

  return (
    <div className="w-full bg-[#FDF6ED] overflow-hidden" >
      <div className="pt-4">

        {/* Franchise Form  */}
        <FranchiseForm />

        {/* Franchise FAQ */}
        <FranchiseFAQ faqData={faqData} />

        {/* Partner Note  */}
        <PartnerNote />

        {/* Investment Details  */}
        <InvestmentDetails STORE_IMAGES={STORE_MODAL_IMAGES}/>

        <ThancosBrouchure />
      </div>
    </div>
  );
}
