// import { useState } from "react";
// import { FiUpload, FiX } from "react-icons/fi";
// import toast from "react-hot-toast";
// import Loader from "./Loader";
// import { addSuggestion } from "../services/suggestionService";

// const FLAVOR_IMAGE = import.meta.env.VITE_SUGGEST_FLAVOAR;

// const initialState = {
//   full_name: "",
//   email: "",
//   suggested_flavour: "",
//   imageFile: null,
//   base64Data: "",
//   fileName: "",
//   fileType: "",
// };

// export default function Suggestion() {
//   const [formData, setFormData] = useState(initialState);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "image") {
//       const file = files?.[0];
//       if (file) {
//         setImagePreview(URL.createObjectURL(file));

//         const reader = new FileReader();
//         reader.onloadend = () => {
//           setFormData((prev) => ({
//             ...prev,
//             base64Data: reader.result,
//             fileName: file.name,
//             fileType: file.type,
//             imageFile: file,
//           }));
//         };
//         reader.readAsDataURL(file);
//       }
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { full_name, email, suggested_flavour } = formData;
//     if (!full_name || !email || !suggested_flavour) {
//       toast.error("Please fill all required fields.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const { fileName, fileType, base64Data } = formData;
//       const payload = { full_name, email, suggested_flavour, fileName, fileType, base64Data };
//       const res = await addSuggestion(payload);

//       if ([200, 201].includes(res.status)) {
//         toast.success("Flavour suggestion submitted!");
//         setFormData(initialState);
//         setImagePreview(null);
//       } else {
//         toast.error("Unexpected server response.");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error?.response?.data?.message || "Something went wrong.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fields = [
//     {
//       name: "full_name",
//       type: "text",
//       placeholder: "Enter your name",
//     },
//     {
//       name: "email",
//       type: "email",
//       placeholder: "Enter Email Address",
//     },
//   ];

//   return (
//     <section className="bg-white w-full flex justify-center p-4 md:py-10 text-gray-500 font-poppins">
//       <div className="max-w-4xl w-full">
//         {/* Banner Image */}
//         <img
//           loading="lazy"
//           src={FLAVOR_IMAGE}
//           alt="Suggest New Flavor"
//           className="w-full h-auto object-contain"
//         />

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           autoComplete="off"
//           className="bg-[#FDF6ED] py-6 md:py-10 px-4 md:px-10 w-full space-y-4"
//         >
//           {fields.map(({ name, type, placeholder }) => (
//             <input
//               key={name}
//               type={type}
//               name={name}
//               placeholder={placeholder}
//               value={formData[name]}
//               onChange={handleChange}
//               className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
//             />
//           ))}

//           <textarea
//             name="suggested_flavour"
//             placeholder="Message"
//             rows={3}
//             value={formData.suggested_flavour}
//             onChange={handleChange}
//             className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
//           />

//           <label className="w-full h-32 border-2 border-dashed border-gray-300 rounded cursor-pointer flex justify-center items-center hover:border-yellow-400 transition relative overflow-hidden">
//             <input
//               type="file"
//               name="image"
//               accept="image/*"
//               className="hidden"
//               onChange={handleChange}
//             />
//             {imagePreview ? (
//               <>
//                 <img
//                   src={imagePreview}
//                   alt="Preview"
//                   className="h-full object-contain rounded"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setImagePreview(null);
//                     setFormData((prev) => ({ ...prev, imageFile: null, base64Data: "", fileName: "", fileType: "" }));
//                   }}
//                   className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full p-1 hover:bg-opacity-80 transition"
//                 >
//                   <FiX size={16} />
//                 </button>
//               </>
//             ) : (
//               <div className="flex flex-col items-center text-gray-500">
//                 <FiUpload className="text-2xl mb-2" />
//                 <span className="text-sm">Click to upload image</span>
//               </div>
//             )}
//           </label>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full md:w-fit bg-[#FFD600] hover:bg-[#FFC800] text-black font-semibold px-8 py-3 rounded transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
//           >
//             {loading ? <Loader /> : "SUBMIT"}
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }






















import { useState } from "react";
import toast from "react-hot-toast";
import Loader from "./Loader";
import { addSuggestion } from "../services/suggestionService";

const FLAVOR_IMAGE = import.meta.env.VITE_SUGGEST_FLAVOAR;

const initialState = {
  full_name: "",
  email: "",
  suggested_flavour: "",
};

export default function Suggestion() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { full_name, email, suggested_flavour } = formData;

    if (!full_name || !email || !suggested_flavour) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const payload = { full_name, email, suggested_flavour };
      const res = await addSuggestion(payload);

      if ([200, 201].includes(res.status)) {
        toast.success("Flavour suggestion submitted!");
        setFormData(initialState);
      } else {
        toast.error("Unexpected server response.");
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "full_name",
      type: "text",
      placeholder: "Enter your name",
    },
    {
      name: "email",
      type: "email",
      placeholder: "Enter Email Address",
    },
  ];

  return (
    <section className="bg-white w-full flex justify-center p-4 md:py-10 text-gray-500 font-poppins">
      <div className="max-w-4xl w-full">
        {/* Banner Image */}
        <img
          loading="lazy"
          src={FLAVOR_IMAGE}
          alt="Suggest New Flavor"
          className="w-full h-auto object-contain"
        />

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="bg-[#FDF6ED] py-6 md:py-10 px-4 md:px-10 w-full space-y-4"
        >
          {fields.map(({ name, type, placeholder }) => (
            <input
              key={name}
              type={type}
              name={name}
              placeholder={placeholder}
              value={formData[name]}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          ))}

          <textarea
            name="suggested_flavour"
            placeholder="Message"
            rows={3}
            value={formData.suggested_flavour}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-fit bg-[#FFD600] hover:bg-[#FFC800] text-black font-semibold px-8 py-3 rounded transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? <Loader /> : "SUBMIT"}
          </button>
        </form>
      </div>
    </section>
  );
}