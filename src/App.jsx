import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Whatsapp from "./components/Whatsapp";
import MainLayout from "./layouts/MainLayout";
import ErrorBoundary from "./components/ErrorBoundory";

// Direct imports (no lazy)
import Home from "./pages/Home";
import AboutUs from "./pages/About";
import Menu from "./pages/Menu";
import Franchise from "./pages/Franchise";
import OurStores from "./pages/OurStores";
import ContactUs from "./pages/ContactUs";
import NotFound from "./pages/NotFound";
import FranchiseQuickUpdate from "./components/FranchiseQuickUpdate";
import QuickOrderUpload from "./pages/QuickOrderUpload";
import FranchiseLoginPopup from "./components/FranchiseLogin";
import QuickOrderUploadLoginPopup from "./components/QuickOrderUploadLogin";
import BlogsPage from "./pages/Blogs";
import AppRoutes from "./routes/AppRoutes";

export default function App() {

  return (
    <>
      <Toaster />
      <Whatsapp />
      <AppRoutes />
    </>
  );
}
