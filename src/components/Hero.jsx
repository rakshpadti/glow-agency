import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-500 opacity-30 blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500 opacity-30 blur-[120px] animate-pulse"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="fade-in">

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            We Don’t Just Market —  
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              {" "}We Scale Brands
            </span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-lg">
            Glow Agency is a full-service digital marketing agency helping brands grow through data-driven strategy, high-converting design, and performance marketing. We don’t guess — we scale.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover-glow"
            >
              Get Free Audit
            </Link>

            <Link
              to="/casestudies"
              className="border border-pink-500 px-6 py-3 rounded-full hover:bg-pink-500/10 hover-glow"
            >
              View Case Studies
            </Link>
          </div>

          {/* STATS */}
          <div className="flex gap-10 mt-10">
            <div className="fade-in">
              <h3 className="text-3xl font-bold text-pink-400">200+</h3>
              <p className="text-gray-400 text-sm">Brands Scaled</p>
            </div>

            <div className="fade-in">
              <h3 className="text-3xl font-bold text-purple-400">3x ROI</h3>
              <p className="text-gray-400 text-sm">Average Growth</p>
            </div>

            <div className="fade-in">
              <h3 className="text-3xl font-bold text-pink-400">5M+</h3>
              <p className="text-gray-400 text-sm">Revenue Generated</p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE CARD */}
        <div className="relative fade-in">

          <div className="bg-gray-900 p-8 rounded-2xl border border-pink-500/20 shadow-xl hover-glow">

            <h3 className="text-xl font-semibold mb-4 text-pink-400">
              Monthly Growth Snapshot
            </h3>

            <div className="space-y-4">

              {/* BAR 1 */}
              <div>
                <p className="text-sm text-gray-400">Traffic Growth</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[80%] h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* BAR 2 */}
              <div>
                <p className="text-sm text-gray-400">Conversion Rate</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[65%] h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* BAR 3 */}
              <div>
                <p className="text-sm text-gray-400">Revenue Growth</p>
                <div className="w-full bg-gray-800 h-2 rounded-full mt-1">
                  <div className="w-[90%] h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-pulse"></div>
                </div>
              </div>

            </div>

            <p className="text-gray-500 text-sm mt-6">
              Real performance data from our recent campaigns.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}