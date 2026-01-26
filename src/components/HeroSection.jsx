import { Link } from "react-router-dom";



export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary to-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* Left Content */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary text-white text-sm font-semibold">
            Premium Cosmetics
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Reveal Your <span className="text-primary">Natural Beauty</span>
          </h1>

          <p className="text-gray-200 text-lg mb-8 max-w-xl">
            Discover high-quality skincare, makeup, and haircare products
            designed to make you feel confident and beautiful every day.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products">
              <button className="bg-primary hover:bg-accent text-white px-8 py-3 rounded-xl font-semibold transition">
                Shop Now
              </button>
            </Link>

            <Link
              to="/categories-about"
              className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-accent transition"
            >
              About Categories
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-full h-full bg-primary opacity-20 rounded-3xl"></div>
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
            alt="Cosmetic Products"
            className="relative rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
