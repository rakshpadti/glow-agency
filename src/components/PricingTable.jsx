import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PricingTable() {
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      monthly: "₹9,999",
      yearly: "₹99,999",
      desc: "Perfect for small businesses starting their growth journey.",
      features: [
        "SEO Optimization",
        "Basic Social Media Management",
        "Monthly Reports",
        "Email Support",
      ],
    },
    {
      name: "Growth",
      monthly: "₹24,999",
      yearly: "₹2,49,999",
      desc: "Best for scaling brands looking for serious growth.",
      features: [
        "Advanced SEO",
        "Paid Ads Management",
        "Content Strategy",
        "Weekly Reports",
        "Priority Support",
      ],
    },
    {
      name: "Premium",
      monthly: "₹49,999",
      yearly: "₹4,99,999",
      desc: "Full-service marketing for aggressive business scaling.",
      features: [
        "Full Marketing Strategy",
        "Ads + SEO + Content",
        "Conversion Optimization",
        "Daily Monitoring",
        "Dedicated Manager",
      ],
    },
  ];

  return (
    <div>

      {/* TOGGLE */}
      <div className="flex justify-center mb-10">
        <div className="bg-gray-900 p-1 rounded-full flex border border-white/10">

          <button
            onClick={() => setIsYearly(false)}
            className={`px-6 py-2 rounded-full transition ${
              !isYearly ? "bg-pink-500 text-white" : "text-gray-400"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setIsYearly(true)}
            className={`px-6 py-2 rounded-full transition ${
              isYearly ? "bg-purple-500 text-white" : "text-gray-400"
            }`}
          >
            Yearly
          </button>

        </div>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-8 items-stretch">

        {plans.map((plan, i) => (
          <div
            key={i}
            className="
              flex flex-col
              h-full
              p-8 rounded-2xl border bg-gray-900 border-white/10
              transition-all duration-300
              hover:scale-105 hover:-translate-y-2
              hover:border-pink-500/50
              hover:shadow-[0_0_35px_rgba(236,72,153,0.25)]
            "
          >

            {/* CONTENT */}
            <div className="flex flex-col flex-1">

              <h3 className="text-2xl font-semibold text-white mb-2">
                {plan.name}
              </h3>

              <p className="text-gray-400 mb-4">
                {plan.desc}
              </p>

              <h2 className="text-3xl font-bold text-pink-400 mb-6">
                {isYearly ? plan.yearly : plan.monthly}
              </h2>

              {/* FEATURES */}
              <ul className="text-gray-300 space-y-2 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>

            </div>

            {/* BUTTON (ALWAYS SAME POSITION + GAP FIXED ABOVE) */}
            <button
              onClick={() => navigate("/contact")}
              className="
                mt-auto w-full py-3 rounded-full font-semibold
                bg-gradient-to-r from-pink-500 to-purple-500
                hover:scale-105 transition
              "
            >
              Get Started
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}