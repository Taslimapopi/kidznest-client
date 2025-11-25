export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold">KidzNest</h2>
          <p className="mt-3 text-gray-300">
            Quality toys for kids — safe, fun & educational. Your child’s happiness starts here.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a className="hover:text-white" href="/">Home</a></li>
            <li><a className="hover:text-white" href="/all-toys">Products</a></li>
            <li><a className="hover:text-white" href="/about">About Us</a></li>
            <li><a className="hover:text-white" href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <ul className="text-gray-300 space-y-2">
            <li>Email: support@kidznest.com</li>
            <li>Phone: +880123456789</li>
            <li>Location: Dhaka, Bangladesh</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} KidzNest — All Rights Reserved.
      </div>
    </footer>
  );
}
