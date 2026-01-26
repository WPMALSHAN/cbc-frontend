import { useState } from "react";

const faqs = [
  {
    question: "Are your cosmetic products safe for sensitive skin?",
    answer:
      "Yes. All our products are dermatologically tested and suitable for sensitive skin types."
  },
  {
    question: "Do you use natural ingredients?",
    answer:
      "We carefully combine natural extracts with scientifically proven ingredients for best results."
  },
  {
    question: "Is animal testing involved?",
    answer:
      "Absolutely not. We are a cruelty-free brand and never test on animals."
  },
  {
    question: "What is your return policy?",
    answer:
      "Products can be returned within 7 days if unopened and unused."
  }
];

export default function FAQ() {
  const [active, setActive] = useState(null);
  const [rating, setRating] = useState(0);

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 mt-3">
            Everything you need to know about our cosmetic products
          </p>
        </div>

        {/* FAQ CARD */}
        <div className="bg-white rounded-2xl shadow-md divide-y">
          {faqs.map((faq, index) => (
            <div key={index} className="p-6">
              <button
                className="flex justify-between items-center w-full text-left"
                onClick={() => setActive(active === index ? null : index)}
              >
                <span className="font-semibold text-lg text-gray-800">
                  {faq.question}
                </span>
                <span className="text-2xl text-gray-400">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* RATING SECTION */}
        <div className="bg-white rounded-2xl shadow-md mt-10 p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Rate Your Experience
          </h2>
          <p className="text-gray-600 mb-5">
            Your feedback helps us improve
          </p>

          <div className="flex justify-center gap-2 text-4xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`cursor-pointer transition ${
                  star <= rating ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          {rating > 0 && (
            <p className="mt-4 text-green-600 font-medium">
              Thank you! You rated us {rating} / 5
            </p>
          )}
        </div>
      </div>
    </div>
  );
}