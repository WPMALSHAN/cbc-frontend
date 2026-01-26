import { useState } from "react";
import HeroHeader from "../components/HeroHeader";
import Footer from "../components/Footer";

/* ---------------- PRODUCTS DATA ---------------- */
const products = [
  {
    id: 1,
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: "Rs. 4,500",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd",
  },
  {
    id: 2,
    name: "Matte Lipstick",
    category: "Makeup",
    price: "Rs. 2,800",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
  },
  {
    id: 3,
    name: "Herbal Shampoo",
    category: "Haircare",
    price: "Rs. 3,200",
    image:
      "https://www.lamaisonvalmont.com/media/catalog/product/s/u/sun_protection_704004_valmont_perfection_restoring_perfection_spf_50_third_2.jpg",
  },
  {
    id: 4,
    name: "Glow Serum",
    category: "Skincare",
    price: "Rs. 5,600",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
  },
];

/* ---------------- FEATURED SLIDER IMAGES ---------------- */
const featuredImages = [
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
  "https://images.unsplash.com/photo-1629198688000-71f23e745b6e",
];

/* ---------------- PAGE COMPONENT ---------------- */
export default function ProductsPage() {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === featuredImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <HeroHeader />

      {/* PAGE HEADER */}
      <section className="bg-gradient-to-r from-primary-light to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Products
          </h1>
          <p className="text-gray-200 max-w-xl mx-auto">
            Explore our premium range of skincare, makeup, and haircare
            products made just for you.
          </p>
        </div>
      </section>

      {/* FILTERS + PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <button className="px-6 py-2 rounded-full bg-primary text-white font-semibold">
            All
          </button>
          <button className="px-6 py-2 rounded-full border hover:bg-primary hover:text-white transition">
            Skincare
          </button>
          <button className="px-6 py-2 rounded-full border hover:bg-primary hover:text-white transition">
            Makeup
          </button>
          <button className="px-6 py-2 rounded-full border hover:bg-primary hover:text-white transition">
            Haircare
          </button>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <span className="text-sm text-primary font-semibold">
                  {product.category}
                </span>

                <h3 className="text-lg font-bold mt-2">
                  {product.name}
                </h3>

                <p className="text-gray-600 mt-1">
                  {product.price}
                </p>

                <button className="mt-4 w-full bg-primary hover:bg-accent text-white py-2 rounded-xl font-semibold transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ⭐ BIG FEATURED SECTION */}
      <section className="w-full bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          {/* IMAGE */}
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src={featuredImages[currentImage]}
              alt="Featured Product"
              className="w-full h-[420px] object-cover transition-all duration-500"
            />
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Discover Our Beauty Essentials
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Elevate your beauty routine with our expertly crafted cosmetic
              products made using premium ingredients for radiant results.
            </p>

            <button
              onClick={nextImage}
              className="px-8 py-3 bg-primary hover:bg-accent text-white rounded-xl font-semibold transition"
            >
              Next →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}