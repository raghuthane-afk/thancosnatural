import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaArrowDown } from 'react-icons/fa';
import TermsAndConditions from './TermsAndCondition';
import { IoDocumentsOutline } from "react-icons/io5";
import { Helmet } from "react-helmet";
import { LOGOS } from '../constants/branding';
import { API_BASE_URL, BACKEND_URL } from '../utils/api';

const domain = `${API_BASE_URL}/quick-orders`;

const FranchiseQuickUpdate = () => {
  const [quickorderdata, setQuickOrderData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("franchisee_manager_token");
    const controller = new AbortController();

    const fetchQuickOrderData = async () => {
      try {
        const response = await axios.get(domain, {
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
          signal: controller.signal,
        });

        const mapped = response.data.data.map((data) => ({
          id: data?.id,
          title: data?.filename,
          description: data?.description,
          file_url: data?.filepath,
          updatedAt: data?.createdAt,
        }));

        setQuickOrderData(mapped);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Error fetching PDFs:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchQuickOrderData();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center gap-4 animate-fadeIn">
        <img
          src={LOGOS.logo}
          alt="Thanco's Logo"
          className="w-16 h-16 animate-pulse"
        />
        <div className="text-gray-700 font-semibold">Loading stock updates...</div>
        <div className="w-10 h-10 border-4 border-green-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!quickorderdata || quickorderdata?.length === 0) {
    return (
      <>
        <Helmet>
          <title>Available Stock | Thanco's Natural Ice Cream</title>
          <meta
            name="description"
            content="No stock PDFs are currently available at Thanco's Natural Ice Cream franchise portal. Check back soon for updates."
          />
        </Helmet>
        <div className="text-center py-10 text-gray-500 min-h-screen flex items-center justify-center">
          No PDF files or Images available.
        </div>
      </>
    );
  }

const getFullImageUrl = (data) => {
  return data?.file_url ? `${BACKEND_URL}/${data.file_url}` : '';
};

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 min-h-screen">
      <Helmet>
        <title>Available Stock | Thanco's Natural Ice Cream</title>
        <meta name="description" content="View the latest available stock PDFs for Thanco's Natural Ice Cream franchisees. Quickly browse or download updated stock lists." />
        <meta property="og:title" content="Available Stock | Thanco's Natural Ice Cream" />
        <meta property="og:description" content="View the latest available stock PDFs for Thanco's Natural Ice Cream franchisees." />
        <meta property="og:image" content="https://thancosnatural.com/assets/Greenlogo.png" />
        <meta property="og:url" content="https://quickorder.thancosnatural.com/" />
        <meta property="og:type" content="website" />
      </Helmet>

      <h2 className="text-lg md:text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-4">
        <IoDocumentsOutline size={25} /> Available Stock
      </h2>

      <div className="grid grid-cols-1 gap-6">
        {quickorderdata?.map((data) => (
          <div
            key={data?.id}
            className="border border-gray-200 rounded bg-[#FDF6ED] shadow hover:shadow-lg transition-all duration-300"
          >
            <div className="p-4 md:p-6">
              <div className="flex items-center mb-2">
                <FaArrowDown className="text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  Quick Order List
                </h3>
              </div>

              {data?.description && (
                <p className="text-gray-600 text-sm mb-2">{data?.description}</p>
              )}
              <p className="text-sm text-gray-500 mb-3">
                Last updated: {new Date(data?.updatedAt).toLocaleString()}
              </p>

              <img
                src={getFullImageUrl(data)}
                alt={data?.title}
                onClick={() => setSelectedImage(getFullImageUrl(data))}
                className="w-full h-auto border rounded mb-3 cursor-pointer"
              />

              {console.log("Full Image URL:", getFullImageUrl(data)) }

              <a
                href={getFullImageUrl(data)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
              >
                View
              </a>
            </div>
          </div>
        ))}
      </div>

      <TermsAndConditions />

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Preview"
            className="max-w-full max-h-full rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );A
};

export default FranchiseQuickUpdate;
