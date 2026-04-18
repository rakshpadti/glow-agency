import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const texts = [
    "Build. Scale. Dominate.",
    "Turn Traffic Into Revenue.",
    "Strategy That Converts."
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden text-white">

      {/* 🌟 BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:22px_22px] opacity-40"></div>

      {/* 🔥 GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-pink-500 opacity-30 blur-[140px]"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-purple-500 opacity-30 blur-[140px]"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* 🎬 HERO TITLE */}
          <motion.h1
            key={texts[index]}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-semibold leading-[1.1] tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-white to-pink-300 text-transparent bg-clip-text">
              {texts[index]}
            </span>
          </motion.h1>

          {/* 📄 DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gray-400 text-lg max-w-lg"
          >
            We help brands grow through performance-driven marketing, conversion-focused design, and scalable digital systems that actually generate revenue.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex gap-4"
          >
            <Link
              to="/contact"
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              Get Free Audit
            </Link>

            <Link
              to="/casestudies"
              className="border border-pink-500 px-6 py-3 rounded-full hover:bg-pink-500/10 transition"
            >
              View Case Studies
            </Link>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex gap-10 mt-10"
          >
            <div>
              <h3 className="text-3xl font-bold text-pink-400">200+</h3>
              <p className="text-gray-400 text-sm">Brands Scaled</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-purple-400">3x ROI</h3>
              <p className="text-gray-400 text-sm">Average Growth</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-pink-400">5M+</h3>
              <p className="text-gray-400 text-sm">Revenue Generated</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="bg-gray-900 p-8 rounded-2xl border border-pink-500/20 shadow-xl">

            <h3 className="text-xl font-semibold mb-4 text-pink-400">
              Monthly Growth Snapshot
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-400">Traffic Growth</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[80%] h-2 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-400">Conversion Rate</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[65%] h-2 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-400">Revenue Growth</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[90%] h-2 bg-gradient-to-r from-pink-500 to-purple-500"></div>
                </div>
              </div>

            </div>

            <p className="text-gray-500 text-sm mt-6">
              Real performance data from our recent campaigns.
            </p>

          </div>
        </motion.div>

      </div>

      {/* SCROLL */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce text-sm">
        ↓ Scroll
      </div>

    </section>
  );
}