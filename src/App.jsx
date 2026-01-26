import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ProductsPage from "./Pages/ProductsPage";
import Dashboard from "./Pages/AdminPage";
import Services from "./Pages/Service";
import Contact from "./Pages/Contact";
import CategoriesAbout from "./Pages/CategoriesAbout";
import AboutUs from "./Pages/AboutUs";
import Text from "./Pages/text";
import FAQ from "./Pages/FAQ";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/categories-about" element={<CategoriesAbout />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="*" element={<h1 className="text-3xl font-bold text-center mt-20">404 - Page Not Found</h1>} />
        <Route path="/text" element={<Text />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </BrowserRouter>
  );
}