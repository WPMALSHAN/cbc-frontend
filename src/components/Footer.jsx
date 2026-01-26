import { Link, Routes } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">ShopEase</h2>
          <p className="text-sm text-gray-400">
            Everything You Need, One Place. Shop Smart. Shop Easy.
          </p>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">

            

            <Link to="/products">
              <li className="hover:text-accent cursor-pointer">Products</li>
            </Link>
            <Link to="/services">
              <li className="hover:text-accent cursor-pointer">Services</li>
            </Link>

            <Link to="/">
              <li className="hover:text-accent cursor-pointer">Home</li>
            </Link>

            <Link to="/about">
              <li className="hover:text-accent cursor-pointer">About</li>
            </Link>

            <Link to="/contact">
              <li className="hover:text-accent cursor-pointer">Contact</li>
            </Link>
            
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <Link to="/faq">
              <li className="hover:text-accent cursor-pointer">FAQ</li>
            </Link>

            
            <li className="hover:text-accent cursor-pointer">Returns</li>
            <li className="hover:text-accent cursor-pointer">Shipping</li>
            <li className="hover:text-accent cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
          <p className="text-sm mb-4">
            Subscribe to get special offers & updates.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-r-lg text-white">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} ShopEase. All rights reserved.
      </div>
    </footer>
  );
}
