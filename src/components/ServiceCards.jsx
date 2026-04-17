import { Link } from "react-router-dom";

export default function ServiceCards() {
  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-7xl mx-auto text-center">

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 fade-in">
          Our Growth{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            Services
          </span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-16 text-lg fade-in">
          We combine creativity, strategy, and performance marketing to deliver
          real business growth. Every service is built to scale your brand faster
          and smarter.
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* CARD TEMPLATE */}
          {[
            {
              title: "SEO Optimization",
              color: "pink",
              desc: "Rank higher on Google and drive consistent organic traffic with advanced keyword strategy, technical SEO, and on-page optimization.",
              points: ["Keyword Research", "Technical SEO", "On-page Optimization"],
            },
            {
              title: "Paid Ads (PPC)",
              color: "purple",
              desc: "Maximize ROI with high-converting Google & Meta ads campaigns optimized for clicks, conversions, and revenue growth.",
              points: ["Google Ads", "Facebook & Instagram Ads", "Conversion Tracking"],
            },
            {
              title: "Social Media Marketing",
              color: "pink",
              desc: "Build brand awareness and engagement through content strategy, reels, and viral growth campaigns.",
              points: ["Content Planning", "Instagram Growth", "Engagement Strategy"],
            },
            {
              title: "Content Marketing",
              color: "purple",
              desc: "High-quality content that builds trust, authority, and drives conversions across all platforms.",
              points: ["Blog Writing", "Video Scripts", "Branding Content"],
            },
            {
              title: "Email Marketing",
              color: "pink",
              desc: "Convert leads into loyal customers with personalized email campaigns and automation funnels.",
              points: ["Email Funnels", "Automation", "Retention Campaigns"],
            },
            {
              title: "Web Design & Development",
              color: "purple",
              desc: "Stunning, fast, and conversion-focused websites designed to turn visitors into customers.",
              points: ["UI/UX Design", "React Websites", "Performance Optimization"],
            },
          ].map((service, i) => (
            <div
              key={i}
              className={`bg-gray-900 p-8 rounded-2xl border transition group fade-in hover-glow ${
                service.color === "pink"
                  ? "border-pink-500/20 hover:border-pink-500"
                  : "border-purple-500/20 hover:border-purple-500"
              }`}
            >

              <h3
                className={`text-xl font-semibold mb-3 ${
                  service.color === "pink"
                    ? "text-pink-400"
                    : "text-purple-400"
                }`}
              >
                {service.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {service.desc}
              </p>

              <ul className="text-sm text-gray-500 mb-6 space-y-1">
                {service.points.map((p, idx) => (
                  <li key={idx}>✔ {p}</li>
                ))}
              </ul>

              <Link
                to="/services"
                className={`${
                  service.color === "pink"
                    ? "text-pink-400"
                    : "text-purple-400"
                } group-hover:underline`}
              >
                Learn More →
              </Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}