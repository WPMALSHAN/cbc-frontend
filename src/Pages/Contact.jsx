import HeroHeader from "../components/HeroHeader";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Header */}
      <HeroHeader />

      {/* Main Content */}
      <main className="flex-grow bg-gray-50">
        <section className="max-w-7xl mx-auto px-6 py-16">

          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
            <p className="text-gray-600">
              Have questions? We’d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-2xl font-semibold mb-6 text-primary">
                Get in Touch
              </h2>

              <ul className="space-y-4 text-gray-600">
                <li>
                  <span className="font-semibold text-gray-800">📍 Address:</span><br />
                  Colombo, Sri Lanka
                </li>
                <li>
                  <span className="font-semibold text-gray-800">📞 Phone:</span><br />
                  +94 77 123 4567
                </li>
                <li>
                  <span className="font-semibold text-gray-800">✉️ Email:</span><br />
                  support@shopease.com
                </li>
              </ul>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-2xl font-semibold mb-6 text-primary">
                Send a Message
              </h2>

              <form className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-lg font-semibold transition"
                >
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}