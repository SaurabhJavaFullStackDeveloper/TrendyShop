import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ShopPage from "./Pages/ShopPage";
import FeaturePage from "./Pages/FeaturePage";
import FaqPage from "./Pages/FaqPage";
import ContactUsPage from "./Pages/ContactUsPage";
import ErrorPage from "./Pages/ErrorPage";
import PrivacyPolicy from "./Components/PrivacyPolicy";
import TermsAndConditionPolicy from "./Components/TermsAndConditionPolicy";
import TestimonialPage from "./Pages/TestimonialPage";
import AdminHomePage from "./Pages/Admin/AdminHomePage";
import AdminMainCategoryPage from "./Pages/Admin/MainCategory/AdminMainCategoryPage";
import AdminCreateMainCategoryPage from "./Pages/Admin/MainCategory/AdminCreateMainCategoryPage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/feature" element={<FeaturePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path="/testimonial" element={<TestimonialPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/tc" element={<TermsAndConditionPolicy />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminHomePage />} />
          <Route
            path="/admin/maincategory"
            element={<AdminMainCategoryPage />}
          />
          <Route
            path="/admin/maincategory/create"
            element={<AdminCreateMainCategoryPage />}
          />
          <Route path="/*" element={<ErrorPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}
