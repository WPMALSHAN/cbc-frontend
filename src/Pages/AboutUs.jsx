export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Header Section */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We are passionate about beauty, confidence, and self-care. Our mission
            is to bring you high-quality cosmetic products you can trust.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Who We Are
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our store was created to make beauty accessible to everyone.
              From skincare to makeup and haircare, we carefully select products
              that enhance your natural beauty.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe beauty is about confidence, self-expression, and feeling
              good in your own skin.
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
              alt="About Us"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-accent shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-xl mb-2">Quality</h3>
            <p className="text-gray-600">
              Only premium and trusted products.
            </p>
          </div>

          <div className="p-6 bg-accent shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-xl mb-2">Care</h3>
            <p className="text-gray-600">
              Products designed with your skin and hair in mind.
            </p>
          </div>

          <div className="p-6 bg-accent shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-xl mb-2">Confidence</h3>
            <p className="text-gray-600">
              Helping you feel beautiful every day.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="/products"
            className="inline-block px-8 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-accent transition"
          >
            Explore Our Products
          </a>
        </div>

      </div>
    </div>
  );
}