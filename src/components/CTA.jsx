import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-black text-center">

      <div className="max-w-4xl mx-auto bg-gradient-to-r from-pink-500/20 to-purple-500/20 p-10 rounded-2xl border border-pink-500/20">

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Scale Your Brand?
        </h2>

        <p className="text-gray-400 mb-6">
          Let’s build a strategy that drives real growth, revenue, and long-term success.
        </p>

        <Link
          to="/contact"
          className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Get Free Audit
        </Link>

      </div>
    </section>
  );
}