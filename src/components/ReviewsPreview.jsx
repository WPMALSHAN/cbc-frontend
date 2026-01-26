export default function ReviewsPreview() {
  const reviews = [
    {
      name: "Nimali",
      text: "Amazing quality products! My skin feels so fresh.",
    },
    {
      name: "Kavindu",
      text: "Fast delivery and premium packaging. Highly recommended!",
    },
    {
      name: "Shehani",
      text: "Best cosmetic store I’ve ordered from in Sri Lanka.",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-primary-dark">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-2xl shadow"
            >
              <p className="text-gray-600 mb-4">
                “{review.text}”
              </p>
              <h4 className="font-semibold text-primary">
                {review.name}
              </h4>
              <div className="text-accent mt-2">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}