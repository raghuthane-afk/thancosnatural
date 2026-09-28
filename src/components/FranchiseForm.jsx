import { useState, useEffect } from "react";
import { State, City } from "country-state-city";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { postErrorHandler } from "./ErrorHandler";
import { addFranchiseEnquiry } from "../services/franchiseService";

export default function FranchiseForm() {
  const initialFormState = {
    name: "",
    email: "",
    phone: "",
    state: "",
    city: "",
    pincode: "",
    profile: "",
    investment: "",
    agree: false,
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const budgets = [
    "12 to 17 Lakhs for KIOSK MODEL",
    "15 to 23 Lakhs for PARLOUR MODEL",
    "27 to 56 Lakhs for CAFE MODEL",
  ];

  useEffect(() => {
    const indianStates = State.getStatesOfCountry("IN");
    setStates(indianStates);
  }, []);

  useEffect(() => {
    if (formData.state) {
      const stateObj = states.find((s) => s.name === formData.state);
      if (stateObj) {
        const stateCities = City.getCitiesOfState("IN", stateObj.isoCode);
        setCities(stateCities);
      }
    } else {
      setCities([]);
    }
  }, [formData.state, states]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "state") {
      setFormData((prev) => ({
        ...prev,
        state: value,
        city: "",
      }));
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.state;
        delete newErrors.city;
        return newErrors;
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.state) newErrors.state = "State is required.";
    if (!formData.city) newErrors.city = "City is required.";
    if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required.";
    if (!formData.profile.trim()) newErrors.profile = "Profile is required.";
    if (!formData.investment) newErrors.investment = "Budget selection is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      const response = await addFranchiseEnquiry(formData)
      if (response.status === 200 || response.status === 201) {
        toast.success("Form submitted successfully!");
        handleReset();
      } else {
        toast.error("Unexpected response from server.");
      }
    } catch (error) {
      postErrorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  const singleInputs = [
    {
      label: "Name",
      name: "name",
      type: "text",
      placeholder: "Your Name",
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "Email",
    },
    {
      label: "Phone number",
      name: "phone",
      type: "tel",
      placeholder: "Phone number",
    },
    {
      label: "Your Profile",
      name: "profile",
      type: "text",
      placeholder: "Enter your current business or work",
    },
  ];

  return (
    <section className="w-full mx-auto py-4 md:py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-xl md:text-4xl font-bold uppercase text-gray-800 mb-4 md:mb-8">
          Franchise Form
        </h2>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="bg-[#fef9f4] p-6 md:p-8 rounded-lg shadow-md space-y-6"
        >
          {/* Single Inputs */}
          {singleInputs.map((field) => (
            <div key={field.name}>
              <label className="block text-gray-700 font-medium mb-1">
                {field.label} <span className="text-red-500">*</span>
              </label>
              <input
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
                autoComplete="off"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors[field.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}

          {/* State, City, Pincode */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                State <span className="text-red-500">*</span>
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Select State</option>
                {states.map((s) => (
                  <option key={s.isoCode} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              {errors.state && (
                <p className="text-red-500 text-sm mt-1">{errors.state}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                City <span className="text-red-500">*</span>
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={!formData.state}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Select City</option>
                {cities.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                name="pincode"
                type="text"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                autoComplete="off"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors.pincode && (
                <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>
              )}
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Your Budget <span className="text-red-500">*</span>
            </label>
            <select
              name="investment"
              value={formData.investment}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="">Select Budget</option>
              {budgets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            {errors.investment && (
              <p className="text-red-500 text-sm mt-1">
                {errors.investment}
              </p>
            )}
          </div>

          {/* Checkbox */}
          <div className="flex items-start">
            <input
              name="agree"
              type="checkbox"
              checked={formData.agree}
              onChange={handleChange}
              autoComplete="off"
              className="h-4 w-4 mt-1 text-yellow-500 border-gray-300 rounded focus:ring-yellow-400"
            />
            <label className="ml-2 text-gray-700 text-sm">
              I agree to receive promotions and newsletters related to Thanco’s Natural.
            </label>
          </div>
          {errors.agree && (
            <p className="text-red-500 text-sm mt-1">{errors.agree}</p>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:justify-end sm:space-x-4 gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 md:w-fit rounded bg-gray-300 text-gray-700 font-semibold hover:bg-gray-400"
              disabled={loading}
            >
              RESET
            </button>
            <button
              type="submit"
              className="w-full md:w-fit px-6 py-2 cursor-pointer rounded bg-yellow-400 text-gray-900 font-semibold hover:bg-yellow-500 flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? <Loader className="w-5 h-5" /> : "SUBMIT"}
            </button>

          </div>
        </form>
      </div>
    </section>
  );
}
