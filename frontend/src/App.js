import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyMobileCTA from "./components/StickyMobileCTA";
import NotificationPopup from "./components/NotificationPopup";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Media from "./pages/Media";
import UserGuide from "./pages/UserGuide";
import BecomePartner from "./pages/BecomePartner";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Navbar />
        <NotificationPopup />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/media" element={<Media />} />
          <Route path="/user-guide" element={<UserGuide />} />
          <Route path="/become-partner" element={<BecomePartner />} />
        </Routes>
        <Footer />
        <StickyMobileCTA />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
