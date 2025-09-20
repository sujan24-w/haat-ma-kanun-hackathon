import React from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./Pages/Index";
import Community from "./Pages/Community";
import Lawyers from "./Pages/Lawyers";
import Resources from "./Pages/Resources";
import Forum from "./Pages/Forum";
import NotFound from "./Pages/NotFound";
import SiteHeader from "./Components/Layout/SiteHeader";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/Community" element={<Community />} />
          <Route path="/Lawyers" element={<Lawyers />} />
          <Route path="/Resources" element={<Resources />} />
          <Route path="/Forum" element={<Forum />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
