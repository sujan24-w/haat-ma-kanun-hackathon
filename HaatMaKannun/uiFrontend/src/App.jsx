
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Pages/Index";
import NotFound from "./Pages/NotFound";
import SiteHeader from "./Components/Layout/SiteHeader";
import Lawyers from "./Pages/Lawyers.jsx"
import Resources from "./Pages/Resources";
import Community from "./Pages/Community.jsx";
import Forum from "./Pages/Forum.jsx"



const App = () => (
  

     
     
     <BrowserRouter>
        <SiteHeader />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/Lawyers" element={<Lawyers />} />
            <Route path="/Resources" element={<Resources />} />
            <Route path="/Community" element={<Community />} />
            <Route path="/Forum" element={<Forum />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
   
);

export default App;