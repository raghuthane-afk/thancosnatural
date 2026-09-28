import { useEffect, useState } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import toast from "react-hot-toast";
import { contactUs } from "../services/contactusService";
import { postErrorHandler } from "../components/ErrorHandler";
import Loader from "../components/Loader";

import { CONTACT_US_IMAGES } from '../constants/branding';

export default function ContactUs() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    country_code: "IN",
    phone_number: "",
    city: "",
    message: "",
  });

  useEffect(() => {
    const list = getCountries().map((c) => ({
      code: c,
      name: new Intl.DisplayNames(["en"], { type: "region" }).of(c),
      dialCode: "+" + getCountryCallingCode(c),
    }));

    list.sort((a, b) => {
      if (a.code === "IN") return -1;
      if (b.code === "IN") return 1;
      return a.name.localeCompare(b.name);
    });

    setCountries(list);
  }, []);

  const inputFields = [
    { name: "full_name", type: "text", placeholder: "Enter Your Full name" },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "city", type: "text", placeholder: "Your City" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.full_name.trim() || !formData.email.trim() || !formData.phone_number.trim()) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      const res = await contactUs(formData);
      if (res.data.success) {
        toast.success("Your enquiry has been submitted successfully!");
        setFormData({
          full_name: "",
          email: "",
          country_code: "IN",
          phone_number: "",
          city: "",
          message: "",
        });
      } else {
        toast.error("Failed to submit. Please try again.");
      }
    } catch (error) {
      postErrorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-[#fef9f4] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="absolute top-0 left-0 w-full h-[250px] md:h-[300px] z-10">
          <img
            loading="lazy"
            src={CONTACT_US_IMAGES.Banner}
            alt="Top Wave"
            className="w-full h-full object-cover object-bottom rounded-b-[60px]"
          />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto pt-[80px] md:pt-[220px] px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex items-center">
            <video
              src={CONTACT_US_IMAGES.Video}
              autoPlay
              loop
              muted
              playsInline
              className="w-70 shadow-md hidden md:block"
            />
            <video
              src={CONTACT_US_IMAGES.Video2}
              autoPlay
              loop
              muted
              playsInline
              className="w-70 shadow-md hidden md:block"
            />
          </div>

          <div className="bg-white rounded-lg p-6 md:p-8 shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              Get in touch with us
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
              {inputFields.map((field) => (
                <input
                  key={field.name}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange}
                  autoComplete="off"
                  className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              ))}

              <div className="flex gap-2">
                <select
                  name="country_code"
                  value={formData.country_code}
                  onChange={handleChange}
                  className="border border-gray-300 px-4 py-3 rounded w-1/2 md:w-1/3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  {countries.map((country) => (
                    <option key={country.code} value={country.dialCode}>
                      {country.name} {country.dialCode}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  autoComplete="off"
                  placeholder="Mobile number"
                  className="border border-gray-300 px-4 py-3 rounded w-1/2 md:w-2/3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                autoComplete="off"
                placeholder="Your Requirements in details"
                rows="4"
                className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-fit bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded transition flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader className="w-5 h-5" /> : "SUBMIT"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}