import { useEffect, useState } from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rohan Sharma",
      role: "Startup Founder",
      text: "Glow Agency completely transformed our business. Our traffic doubled in just 3 months!",
    },
    {
      name: "Anjali Mehta",
      role: "E-commerce Owner",
      text: "Their ad strategy gave us 3x ROI. Highly professional and results-driven team.",
    },
    {
      name: "Vikram Patel",
      role: "Coach & Creator",
      text: "Best marketing agency we've worked with. Clean strategy, real results.",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 px-6 bg-black overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-[-120px] left-[-100px] w-[400px] h-[400px] bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-120px] right-[-100px] w-[400px] h-[400px] bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">

        {/* HEADER */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          What Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            Clients Say
          </span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Real feedback from clients who scaled their business with us.
        </p>

        {/* SLIDER */}
        <div className="relative">

          {reviews.map((r, i) => (
            <div
              key={i}
              className={`
                absolute top-0 left-0 w-full transition-all duration-700
                ${
                  i === index
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-10"
                }
              `}
            >
              <div
                className="
                  bg-gray-900
                  p-10 rounded-2xl
                  border border-white/10
                  hover:border-pink-500/50
                  transition
                  text-left
                  shadow-[0_0_20px_rgba(236,72,153,0.08)]
                "
              >
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  “{r.text}”
                </p>

                <div>
                  <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-semibold text-lg">
                    {r.name}
                  </h4>
                  <p className="text-gray-400 text-sm">{r.role}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="h-64"></div>

        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              onClick={() => setIndex(i)}
              className={`transition-all ${
                i === index
                  ? "w-6 h-2 bg-pink-500 rounded-full"
                  : "w-2.5 h-2.5 bg-gray-600 rounded-full"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}