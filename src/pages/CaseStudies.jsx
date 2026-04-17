import CaseCard from "../components/CaseCard";

export default function CaseStudies() {

  const cases = [
    {
      id: 1,
      title: "Ecommerce Fashion Brand",
      industry: "Ecommerce",
      result: "↑ 200% Traffic",
      desc: "Scaled organic traffic and improved product visibility through SEO & content strategy."
    },
    {
      id: 2,
      title: "SaaS Startup Growth",
      industry: "Software",
      result: "3x ROI",
      desc: "Optimized paid ads and landing pages to significantly boost conversions."
    },
    {
      id: 3,
      title: "Personal Brand Influencer",
      industry: "Creator Economy",
      result: "100K+ Followers",
      desc: "Executed viral content strategy leading to massive audience growth."
    }
  ];

  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Case Study{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Results
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Real results from real clients. We focus on measurable growth that
            impacts your bottom line.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c) => (
            <CaseCard key={c.id} {...c} />
          ))}
        </div>

      </div>
    </section>
  );
}