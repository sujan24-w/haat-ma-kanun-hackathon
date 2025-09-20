import React from "react";
import {  Routes, Route } from "react-router-dom";

// Import all page components once
import Index from "./Pages/Index";
import Community from "./Pages/Community";
import Lawyers from "./Pages/Lawyers";
import Resources from "./Pages/Resources";
import Forum from "./Pages/Forum";
import FAQs from "./Pages/FAQs";
import NotFound from "./Pages/NotFound";
import AboutUs from "./Pages/AboutUs";
import SiteHeader from "./Components/Layout/SiteHeader";

export default function App() {
  return (
    <main className="container mx-auto px-4 py-8">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/Community" element={<Community />} />
          <Route path="/Lawyers" element={<Lawyers />} />
          <Route path="/Resources" element={<Resources />} />
          <Route path="/FAQs" element={<FAQs />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
  );
}
