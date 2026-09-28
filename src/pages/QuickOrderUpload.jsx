// import { useEffect, useState } from 'react';
// import { FaCloudUploadAlt } from "react-icons/fa";
// import uploadimage from '../assets/uploadimage.png'
// import { API_BASE_URL } from '../utils/api';

// const QuickOrderUpload = () => {
//   const [file, setFile] = useState(null);
//   const [description, setDescription] = useState('');
//   const [uploading, setUploading] = useState(false);
//   const [successMsg, setSuccessMsg] = useState('');
//   const [errorMsg, setErrorMsg] = useState('');
//   const [uploadedFile, setUploadedFile] = useState(null);
//   const [allFiles, setAllFiles] = useState([]);

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//     setSuccessMsg('');
//     setErrorMsg('');
//   };

//   const domain = `${API_BASE_URL}/quick-orders`

//   const fetchAllFiles = async () => {
//     try {
//       const res = await fetch(domain);
//       const result = await res.json();
//       if (result.success) {
//         setAllFiles(result.data);
//       }
//     } catch (err) {
//       console.error('Error fetching files:', err);
//     }
//   };

//   useEffect(() => {
//     fetchAllFiles();
//   }, []);

//   const handleUpload = async () => {
//     if (!file) return setErrorMsg('Please select a file.');

//     setUploading(true);
//     setErrorMsg('');
//     setSuccessMsg('');

//     const reader = new FileReader();

//     reader.onloadend = async () => {
//       const base64 = reader.result;

//       try {
//         const response = await fetch(`${domain}`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             fileName: file.name,
//             fileType: file.type,
//             base64Data: base64,
//             description,
//           }),
//         });

//         const result = await response.json();
//         if (result.success) {
//           setSuccessMsg('File uploaded successfully.');
//           setUploadedFile({ name: file.name, type: file.type, url: result.data?.url });
//           setFile(null);
//           setDescription('');
//           fetchAllFiles();
//         } else {
//           setErrorMsg(result.message || 'Upload failed.');
//         }
//       } catch (error) {
//         console.error(error);
//         setErrorMsg('Upload failed.');
//       } finally {
//         setUploading(false);
//       }
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 bg-white min-h-screen">
//       <div className='flex items-center gap-4 mb-4'>
//         <FaCloudUploadAlt size={30} />
//         <h2 className="text-lg md:text-3xl font-bold text-gray-800 ">Upload Document</h2>
//       </div>

//       <div className='bg-[#FDF6ED] p-4 shadow flex items-center justify-center '>
//         <div className='w-full md:w-4xl flex flex-col items-center '>
//              <img src={uploadimage} className='hidden md:block w-70 text-center' />
//           <div className="mb-6 w-full">
//             <label className="block text-gray-700 font-semibold mb-2">File</label>
//             <div className="flex items-center justify-center border-2 border-dashed border-green-400 rounded-lg px-4 py-10 cursor-pointer bg-green-50 hover:bg-green-100 transition">
//               <input
//                 type="file"
//                 accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
//                 onChange={handleFileChange}
//                 className="hidden"
//                 id="fileUpload"
//               />
//               <label htmlFor="fileUpload" className="flex flex-col items-center justify-center cursor-pointer">
//                 <FaCloudUploadAlt size={40} className="text-green-500 mb-2" />
//                 <span className="text-sm md:text-mdtext-gray-600 text-center">{file ? file.name : 'Click to upload or drag & drop your file'}</span>
//               </label>
//             </div>
//           </div>

//           <div className="mb-6 w-full">
//             <label className="block text-gray-700 font-semibold mb-2">Description (optional)</label>
//             <input
//               type="text"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Enter a short description..."
//               className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:ring-2 focus:ring-green-200"
//             />
//           </div>

//           {errorMsg && <p className="text-red-600 text-sm mb-4">{errorMsg}</p>}
//           {successMsg && <p className="text-green-600 text-sm mb-4">{successMsg}</p>}

//           <button
//             onClick={handleUpload}
//             disabled={uploading}
//             className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold shadow-lg transition disabled:opacity-50"
//           >
//             {uploading ? 'Uploading...' : (
//               <>
//                 <FaCloudUploadAlt className="mr-2" size={20} /> Upload File
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//       {uploadedFile && (
//         <div className="mt-8  pt-6">
//           <h3 className="text-xl font-semibold text-gray-800 mb-2">Uploaded File Details</h3>
//           <p><strong>Name:</strong> {uploadedFile.name}</p>
//           <p><strong>Type:</strong> {uploadedFile.type}</p>
//           {uploadedFile.url && (
//             <p>
//               <strong>Preview:</strong> <a href={uploadedFile.url} target="_blank" rel="noopener noreferrer" className="text-green-600 underline">View File</a>
//             </p>
//           )}
//         </div>
//       )}

//       {allFiles.length > 0 && (
//         <div className="mt-6 md:mt-10 bg-[#FDF6ED] p-4 md:p-6 shadow-lg flex items-center justify-center w-full">
//           <div className='w-full md:w-4xl'>
//             <h3 className="text-xl font-bold text-gray-800 mb-4">Uploaded File</h3>
//             <ul className="space-y-3">
//               {allFiles.map((file) => (
//                 <li key={file.id} className="flex justify-between items-center border p-4 rounded-md shadow-sm">
//                   <div>
//                     <p className="font-medium text-gray-800">{file.filename}</p>
//                     {file.description && <p className="text-sm text-gray-600">{file.description}</p>}
//                   </div>
//                   <a
//                     href={file.filepath}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-block bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition text-sm font-medium"
//                   >
//                     View
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QuickOrderUpload;












import { useEffect, useState } from 'react';
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadimage from '../assets/uploadimage.png';
import { API_BASE_URL } from '../utils/api';

const QuickOrderUpload = () => {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [allFiles, setAllFiles] = useState([]);

  const domain = `${API_BASE_URL}/quick-orders`;

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setSuccessMsg('');
    setErrorMsg('');
  };

  const fetchAllFiles = async () => {
    try {
      const res = await fetch(domain);
      const result = await res.json();
      if (result.success) {
        setAllFiles(result.data);
      }
    } catch (err) {
      console.error('Error fetching files:', err);
    }
  };

  useEffect(() => {
    fetchAllFiles();
  }, []);

  const handleUpload = async () => {
    if (!file) return setErrorMsg('Please select a file.');

    setUploading(true);
    setErrorMsg('');
    setSuccessMsg('');

    // --- KEY CHANGE: Use FormData instead of Base64 ---
    const formData = new FormData();
    formData.append('file', file); // 'file' must match upload.single('file') in backend
    formData.append('description', description);

    try {
      const response = await fetch(`${domain}`, {
        method: 'POST',
        // Note: Do NOT set Content-Type header when sending FormData, 
        // the browser will set it automatically with the correct boundary.
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMsg('File uploaded successfully.');
        setFile(null);
        setDescription('');
        fetchAllFiles(); // Refresh the list
      } else {
        setErrorMsg(result.message || 'Upload failed.');
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Server error. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 bg-white min-h-screen">
      <div className='flex items-center gap-4 mb-4'>
        <FaCloudUploadAlt size={30} />
        <h2 className="text-lg md:text-3xl font-bold text-gray-800 ">Upload Document</h2>
      </div>

      <div className='bg-[#FDF6ED] p-4 shadow flex items-center justify-center '>
        <div className='w-full md:w-4xl flex flex-col items-center '>
          <img src={uploadimage} className='hidden md:block w-70 text-center' alt="upload visual" />
          
          <div className="mb-6 w-full">
            <label className="block text-gray-700 font-semibold mb-2">File</label>
            <div className="flex items-center justify-center border-2 border-dashed border-green-400 rounded-lg px-4 py-10 cursor-pointer bg-green-50 hover:bg-green-100 transition">
              <input
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
                onChange={handleFileChange}
                className="hidden"
                id="fileUpload"
              />
              <label htmlFor="fileUpload" className="flex flex-col items-center justify-center cursor-pointer">
                <FaCloudUploadAlt size={40} className="text-green-500 mb-2" />
                <span className="text-sm md:text-md text-gray-600 text-center">
                  {file ? file.name : 'Click to upload or drag & drop your file'}
                </span>
              </label>
            </div>
          </div>

          <div className="mb-6 w-full">
            <label className="block text-gray-700 font-semibold mb-2">Description (optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter a short description..."
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:ring-2 focus:ring-green-200"
            />
          </div>

          {errorMsg && <p className="text-red-600 text-sm mb-4">{errorMsg}</p>}
          {successMsg && <p className="text-green-600 text-sm mb-4">{successMsg}</p>}

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold shadow-lg transition disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : (
              <>
                <FaCloudUploadAlt className="mr-2" size={20} /> Upload File
              </>
            )}
          </button>
        </div>
      </div>

      {allFiles.length > 0 && (
        <div className="mt-6 md:mt-10 bg-[#FDF6ED] p-4 md:p-6 shadow-lg flex items-center justify-center w-full">
          <div className='w-full md:w-4xl'>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Uploaded Files</h3>
            <ul className="space-y-3">
              {allFiles.map((item) => (
                <li key={item.id} className="flex justify-between items-center border p-4 rounded-md shadow-sm bg-white">
                  <div>
                    <p className="font-medium text-gray-800">{item.filename}</p>
                    {item.description && <p className="text-sm text-gray-600">{item.description}</p>}
                  </div>
                  <a
                    // KEY CHANGE: Concatenate Base URL with the stored path
                    href={`${API_BASE_URL}/${item.filepath}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition text-sm font-medium"
                  >
                    View
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickOrderUpload;