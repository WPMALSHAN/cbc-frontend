export default function CategoriesAbout() {
  return (
    <div className="min-h-screen bg- from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12 bg-">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Our Categories
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Our categories are designed to help you find the perfect products for your needs.
            Browse through the sections to discover high-quality cosmetics, skincare, hair care,
            makeup, and more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 bg-accent-light shadow-lg rounded-2xl border border-gray-100 hover:shadow-2xl transition">
            <h2 className="font-bold text-2xl mb-2 text-gray-900">Hair</h2>
            <p className="text-gray-600">
              Shampoos, conditioners, oils, masks and styling products.
            </p>
          </div>

          <div className="p-8 bg-accent-light  shadow-lg rounded-2xl border border-gray-100 hover:shadow-2xl transition">
            <h2 className="font-bold text-2xl mb-2 text-gray-900">Skin</h2>
            <p className="text-gray-600">
              Face cleansers, moisturizers, serums, masks and sunscreen.
            </p>
          </div>

          <div className="p-8 bg-accent-light shadow-lg rounded-2xl border border-gray-100 hover:shadow-2xl transition">
            <h2 className="font-bold text-2xl mb-2 text-gray-900">Makeup</h2>
            <p className="text-gray-600">
              Foundations, lipsticks, eye products, brushes and more.
            </p>
          </div>

          <div className="p-8 bg-accent-light shadow-lg rounded-2xl border border-gray-100 hover:shadow-2xl transition">
            <h2 className="font-bold text-2xl mb-2 text-gray-900">Body & Bath</h2>
            <p className="text-gray-600">
              Body lotions, scrubs, shower gels and bath products.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/products"
            className="inline-block px-8 py-3 bg-primary text-white rounded-xl hover:bg-accent transition font-semibold"
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
}