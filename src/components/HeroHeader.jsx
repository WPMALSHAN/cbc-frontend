export default function HeroHeader() {
  return (
    <section className="bg-gradient-to-r from-primary to-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Everything You Need, One Place
        </h1>

        {/* Sub Heading */}
        <p className="text-lg md:text-xl text-blue-100 mb-8">
          Shop Smart. Shop Easy.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-xl font-semibold transition">
            Shop Now
          </button>

          <button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition">
            Browse Products
          </button>
        </div>

      </div>
    </section>
  );
}