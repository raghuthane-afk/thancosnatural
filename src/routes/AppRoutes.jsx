// routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";
import { lazy } from "react";
import MainLayout from "../layouts/MainLayout";
import ErrorBoundary from "../components/ErrorBoundory";
import QuickOrderUpload from "../pages/QuickOrderUpload";
import QuickOrderUploadLoginPopup from "../components/QuickOrderUploadLogin";
import FranchiseLoginPopup from "../components/FranchiseLogin";
import FranchiseQuickUpdate from "../components/FranchiseQuickUpdate";
import BlogsPage from "../pages/Blogs";
import Gallery from "../pages/Gallery";

// Lazy-loaded pages
const Home = lazy(() => import("../pages/Home"));
const AboutUs = lazy(() => import("../pages/About"));
const Menu = lazy(() => import("../pages/Menu"));
const Franchise = lazy(() => import("../pages/Franchise"));
const OurStores = lazy(() => import("../pages/OurStores"));
const ContactUs = lazy(() => import("../pages/ContactUs"));
const Blogs = lazy(() => import("../pages/Blogs"));
const NotFound = lazy(() => import("../pages/NotFound"));

const AppRoutes = () => {
  return (
           <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <ErrorBoundary>
                <Home />
              </ErrorBoundary>
            }
          />
          <Route
            path="/about-us"
            element={
              <ErrorBoundary>
                <AboutUs />
              </ErrorBoundary>
            }
          />
          <Route
            path="/our-menu"
            element={
              <ErrorBoundary>
                <Menu />
              </ErrorBoundary>
            }
          />
          <Route
            path="/franchise-enquiry"
            element={
              <ErrorBoundary>
                <Franchise />
              </ErrorBoundary>
            }
          />
          <Route
            path="/our-stores"
            element={
              <ErrorBoundary>
                <OurStores />
              </ErrorBoundary>
            }
          />
            <Route
            path="/our-gallery"
            element={
              <ErrorBoundary>
                <Gallery />
              </ErrorBoundary>
            }
          />

          
          <Route
            path="/contact-us"
            element={
              <ErrorBoundary>
                <ContactUs />
              </ErrorBoundary>
            }
          />
          <Route
            path="/franchise-updates"
            element={
              <ErrorBoundary>
                <FranchiseLoginPopup>
                  <FranchiseQuickUpdate />
                </FranchiseLoginPopup>
              </ErrorBoundary>
            }
          />
           <Route
            path="/blogs"
            element={
              <ErrorBoundary>
                <BlogsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="/quickorder-upload"
            element={
              <ErrorBoundary>
                <QuickOrderUploadLoginPopup>
                  <QuickOrderUpload />
                </QuickOrderUploadLoginPopup>
              </ErrorBoundary>
            }
          />
          <Route
            path="*"
            element={
              <ErrorBoundary>
                <NotFound />
              </ErrorBoundary>
            }
          />
        </Route>
      </Routes>
  );
};

export default AppRoutes;
