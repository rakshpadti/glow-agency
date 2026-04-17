import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  const box =
    "bg-gray-900 p-8 rounded-2xl border-2 border-gray-700 transition hover:border-pink-500/40 hover:scale-[1.02] duration-300";

  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Our Premium{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Marketing Services
            </span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            We provide end-to-end digital marketing solutions designed to scale
            your brand, increase revenue, and dominate your market.
          </p>
        </div>

        {/* SERVICES */}
        <div className="space-y-20">

          {/* SEO */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-semibold text-pink-400 mb-4">
                SEO Optimization
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Our SEO strategies are built to rank your website on top of search engines,
                drive organic traffic, and generate consistent leads.
              </p>

              <ul className="text-gray-400 space-y-2">
                <li>✔ Keyword Research & Strategy</li>
                <li>✔ Technical SEO Optimization</li>
                <li>✔ On-page & Off-page SEO</li>
                <li>✔ Content Optimization</li>
              </ul>
            </div>

            <div className={box}>
              <p className="text-gray-400">
                We helped brands achieve 200%+ traffic growth through smart SEO systems.
              </p>
            </div>
          </div>

          {/* PPC */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`order-2 md:order-1 ${box}`}>
              <p className="text-gray-400">
                High-ROI ad campaigns across Google & Meta with optimized targeting.
              </p>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                Paid Advertising (PPC)
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                We create high-performing ad campaigns that maximize ROI and conversions.
              </p>

              <ul className="text-gray-400 space-y-2">
                <li>✔ Google Ads Management</li>
                <li>✔ Facebook & Instagram Ads</li>
                <li>✔ Funnel Optimization</li>
                <li>✔ A/B Testing</li>
              </ul>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-semibold text-pink-400 mb-4">
                Social Media Marketing
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Grow your brand presence with viral content and engagement strategies.
              </p>

              <ul className="text-gray-400 space-y-2">
                <li>✔ Content Creation</li>
                <li>✔ Instagram Growth Strategy</li>
                <li>✔ Engagement Campaigns</li>
                <li>✔ Reels & Viral Content</li>
              </ul>
            </div>

            <div className={box}>
              <p className="text-gray-400">
                We’ve grown creators to 100K+ followers using strategic content systems.
              </p>
            </div>
          </div>

          {/* CONTENT */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`order-2 md:order-1 ${box}`}>
              <p className="text-gray-400">
                Content that builds trust, authority, and conversions.
              </p>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                Content Marketing
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                High-quality content that positions your brand as an authority.
              </p>

              <ul className="text-gray-400 space-y-2">
                <li>✔ Blog Writing</li>
                <li>✔ Video Content Strategy</li>
                <li>✔ Copywriting</li>
                <li>✔ Branding Content</li>
              </ul>
            </div>
          </div>

          {/* EMAIL */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-semibold text-pink-400 mb-4">
                Email Marketing
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Convert leads into loyal customers with automated funnels.
              </p>

              <ul className="text-gray-400 space-y-2">
                <li>✔ Email Funnels</li>
                <li>✔ Automation</li>
                <li>✔ Retargeting Campaigns</li>
                <li>✔ Retention Strategy</li>
              </ul>
            </div>

            <div className={box}>
              <p className="text-gray-400">
                Increase customer lifetime value with automation systems.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center bg-gray-900 p-10 rounded-2xl border-2 border-gray-700">
          <h2 className="text-2xl font-semibold mb-4 text-purple-400">
            Ready to scale your business?
          </h2>

          <p className="text-gray-400 mb-6">
            Let’s build a custom growth strategy tailored to your goals.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Get Free Strategy Call
          </button>
        </div>

      </div>
    </section>
  );
}