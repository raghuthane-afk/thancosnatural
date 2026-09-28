import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LOGOS } from "../constants/branding"; // adjust path if needed

export default function QuickOrderUploadLoginPopup({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const loginStatus = localStorage.getItem("thancos_quickorder_login");
        if (loginStatus === "true") {
            setIsLoggedIn(true);
        } else {
            setShowPopup(true);
        }
    }, []);

    const handleLogin = () => {
        if (password.trim().toLowerCase() === "thancos321".toLowerCase()) {
            localStorage.setItem("thancos_quickorder_login", "true");
            setIsLoggedIn(true);
            setShowPopup(false);
        } else {
            setError("Incorrect password. Please try again.");
        }
    };

    const handleClose = () => {
        navigate(-1); // go to previous page
    };

    if (!isLoggedIn && showPopup) {
        return (
            <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm relative text-center animate-fadeIn">

                    {/* Close Button */}
                    <button
                        onClick={handleClose}
                        className="absolute top-2 right-3 text-gray-400 hover:text-black text-2xl font-bold"
                    >
                        &times;
                    </button>

                    <img
                        src={LOGOS.logo}
                        alt="Thanco's Logo"
                        className="mx-auto w-24 h-auto mb-4 object-contain"
                    />

                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Admin Access</h2>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setError("");
                        }}
                        placeholder="Enter password"
                        className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500 mb-2"
                    />

                    {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

                    <button
                        onClick={handleLogin}
                        className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700 transition duration-200"
                    >
                        Login
                    </button>
                </div>
            </div>
        );
    }

    return children;
}
