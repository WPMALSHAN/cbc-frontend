export default function Categories() {
  const categories = [
    { name: "Skincare", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883" },
    { name: "Makeup", image: "https://images.unsplash.com/photo-1526045478516-99145907023c" },
    { name: "Haircare", image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6" },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary-dark">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="group cursor-pointer rounded-3xl overflow-hidden shadow-lg"
            >
              <div className="relative h-64">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h3 className="text-2xl font-semibold text-white">
                    {cat.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}