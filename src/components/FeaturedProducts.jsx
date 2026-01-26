export default function FeaturedProducts() {
  const products = [
    { id: 1, name: "Glow Face Serum", price: "Rs. 4,500", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd" },
    { id: 2, name: "Luxury Lipstick", price: "Rs. 2,800", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8F799CGLBnvhHEMsH8Za-muG_XfA-pI87sYPueTYjxJxxQ4AGvQ6iLVU&s" },
    { id: 3, name: "Hair Repair Oil", price: "Rs. 3,200", image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e" },
    { id: 4, name: "Moisturizing Cream", price: "Rs. 3,900", image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07" },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary-dark">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover rounded-t-2xl"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">
                  {product.name}
                </h3>
                <p className="text-primary font-bold mb-4">
                  {product.price}
                </p>

                <button className="w-full bg-primary hover:bg-accent text-white py-2 rounded-lg font-semibold transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}