import PricingTable from "../components/PricingTable";
import { useNavigate } from "react-router-dom";

export default function Pricing() {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-7xl mx-auto text-center">

        {/* HEADER */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Simple, Transparent{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            Pricing
          </span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mb-16">
          Choose a plan that fits your business goals. Whether you're just starting
          or scaling aggressively, we have the right strategy for you.
        </p>

        {/* TABLE */}
        <PricingTable />

        {/* EXTRA CTA (FIXED) */}
        <div className="mt-20 bg-gray-900 p-10 rounded-2xl border border-pink-500/20">

          <h2 className="text-2xl font-semibold mb-4 text-pink-400">
            Not sure which plan is right for you?
          </h2>

          <p className="text-gray-400 mb-6">
            Get a free consultation and we’ll recommend the best strategy tailored
            to your business goals.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Book Free Consultation
          </button>

        </div>

      </div>
    </section>
  );
}     