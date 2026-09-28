import { IoDocumentsOutline } from "react-icons/io5";
import { CiSquareCheck } from "react-icons/ci";

const TermsAndConditions = () => {
  return (
    <div className="w-full py-8 sm:py-12 mt-4">
      <div className="flex items-center gap-4 mb-6">
        <IoDocumentsOutline size={40} />
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
          Terms and Conditions – Quick Order Supply
        </h2>
      </div>

      <ul className="list-none text-gray-700 space-y-4 text-sm sm:text-base leading-relaxed">
        <li className="flex items-start gap-3">
          <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
            <CiSquareCheck className="text-green-600 w-6 h-6" />
          </div>
          <span>
            <strong>Quick Order supply</strong> covers only standard products
            listed in the Quick Order catalog or list.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
            <CiSquareCheck className="text-green-600 w-6 h-6" />
          </div>
          <span>
            All orders are subject to <strong>stock availability</strong> at the
            time of confirmation.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
            <CiSquareCheck className="text-green-600 w-6 h-6" />
          </div>
          <span>
            Orders can be placed via <strong>Shoptree</strong>, with{" "}
            <strong>REMARK</strong> as “QUICK ORDER”.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
            <CiSquareCheck className="text-green-600 w-6 h-6" />
          </div>
          <span>
            Orders placed before the <strong>daily cut-off time</strong> will be
            processed the same day or next day.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
            <CiSquareCheck className="text-green-600 w-6 h-6" />
          </div>
          <span>
            The supplier is not liable for delays caused by factors beyond its
            control (e.g. <em>transport strikes, force majeure</em>).
          </span>
        </li>
      </ul>
    </div>
  );
};

export default TermsAndConditions;
