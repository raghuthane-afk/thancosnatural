import { useState } from "react";
import axios from "axios";
import { FaUpload, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { API_BASE_URL } from "../utils/api";

const FranchiseeUploader = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select an Excel file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setError(null);
      setResult(null);

      const res = await axios.post(`${API_BASE_URL}/franchise/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data.result || res.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.error ||
          "Something went wrong. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow p-6 rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-[#3c2317]">
        Upload Franchisee Excel
      </h2>

      <div className="mb-4">
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <button
        onClick={handleUpload}
        disabled={uploading}
        className="w-full flex justify-center items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded transition"
      >
        {uploading ? (
          <span>Uploading...</span>
        ) : (
          <>
            <FaUpload /> Upload File
          </>
        )}
      </button>

      {result && (
        <div className="mt-6 bg-green-100 text-green-800 p-4 rounded">
          <div className="flex items-center gap-2 mb-2">
            <FaCheckCircle className="text-green-600" />
            <span className="font-bold">Upload Successful!</span>
          </div>
          <p className="text-sm">
            Inserted: {result.inserted} | Updated: {result.updated} | Skipped:{" "}
            {result.skipped}
          </p>
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-100 text-red-800 p-4 rounded">
          <div className="flex items-center gap-2 mb-2">
            <FaExclamationTriangle className="text-red-600" />
            <span className="font-bold">Error:</span>
          </div>
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default FranchiseeUploader;
