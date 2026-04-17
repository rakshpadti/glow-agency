import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-pink-500/10 pt-16 pb-8 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-pink-400 mb-4">
            Glow<span className="text-purple-400">Agency</span>
          </h2>
          <p className="text-gray-400 text-sm">
            We help brands grow through strategy, design, and performance marketing.
            Scaling businesses with real results.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-pink-400">Home</Link></li>
            <li><Link to="/services" className="hover:text-pink-400">Services</Link></li>
            <li><Link to="/casestudies" className="hover:text-pink-400">Case Studies</Link></li>
            <li><Link to="/team" className="hover:text-pink-400">Team</Link></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>SEO Optimization</li>
            <li>Paid Ads</li>
            <li>Social Media</li>
            <li>Content Marketing</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>hello@glowagency.com</li>
            <li>India (Remote)</li>
            <li>+91 99999 99999</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="mt-12 text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} Glow Agency. All rights reserved.
      </div>

    </footer>
  );
}