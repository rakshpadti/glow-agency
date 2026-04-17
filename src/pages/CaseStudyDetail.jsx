import { useParams } from "react-router-dom";

export default function CaseStudyDetail() {
  const { id } = useParams();

  // MOCK DATA (you can expand later)
  const caseData = {
    1: {
      title: "Ecommerce Fashion Brand Growth",
      challenge:
        "The brand struggled with low organic traffic and poor product visibility in search engines. Their website lacked SEO structure and content depth.",
      strategy:
        "We implemented a full SEO strategy including keyword research, on-page optimization, technical fixes, and consistent blog content creation.",
      results: [
        "↑ 200% increase in organic traffic",
        "↑ 120% increase in product page rankings",
        "↑ 75% boost in conversions",
      ],
    },
    2: {
      title: "SaaS Startup Paid Ads Scaling",
      challenge:
        "The startup was spending heavily on ads but had low ROI and poor conversion rates due to weak landing pages.",
      strategy:
        "We redesigned landing pages, optimized ad targeting, and implemented A/B testing for performance improvements.",
      results: [
        "3x return on ad spend (ROAS)",
        "↓ 40% cost per acquisition",
        "↑ 60% conversion rate",
      ],
    },
    3: {
      title: "Influencer Personal Brand Growth",
      challenge:
        "The creator struggled to grow consistently and lacked a clear content strategy.",
      strategy:
        "We developed a viral content framework, optimized posting schedule, and improved engagement strategy.",
      results: [
        "100K+ followers growth in 3 months",
        "↑ 5x engagement rate",
        "Brand collaborations increased significantly",
      ],
    },
  };

  const data = caseData[id];

  if (!data) {
    return (
      <div className="text-center py-20 text-gray-400">
        Case Study Not Found
      </div>
    );
  }

  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-4xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          {data.title}
        </h1>

        {/* CHALLENGE */}
        <div className="mb-10 bg-gray-900 p-6 rounded-xl border border-pink-500/20">
          <h2 className="text-xl font-semibold mb-3 text-pink-400">
            Challenge
          </h2>
          <p className="text-gray-400">{data.challenge}</p>
        </div>

        {/* STRATEGY */}
        <div className="mb-10 bg-gray-900 p-6 rounded-xl border border-purple-500/20">
          <h2 className="text-xl font-semibold mb-3 text-purple-400">
            Strategy
          </h2>
          <p className="text-gray-400">{data.strategy}</p>
        </div>

        {/* RESULTS */}
        <div className="bg-gray-900 p-6 rounded-xl border border-pink-500/20">
          <h2 className="text-xl font-semibold mb-4 text-pink-400">
            Results
          </h2>

          <ul className="space-y-3">
            {data.results.map((res, i) => (
              <li
                key={i}
                className="bg-black border border-pink-500/20 px-4 py-3 rounded-lg text-gray-300"
              >
                {res}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}