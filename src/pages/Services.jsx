import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

/* ---------- SECTION REVEAL HOOK ---------- */
function useReveal() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

/* ---------- LIST REVEAL HOOK ---------- */
function useListReveal() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

/* ---------- SECTION WRAPPER ---------- */
function Section({ children }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
}

/* ---------- KEYNOTE BULLET ---------- */
function Bullet({ text, index, visible }) {
  return (
    <li
      className={`
        flex items-start gap-3 text-gray-300
        transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
      style={{
        transitionDelay: visible ? `${index * 120}ms` : "0ms",
      }}
    >
      <span className="mt-1 text-pink-400">✦</span>
      <span className="hover:text-white transition">{text}</span>
    </li>
  );
}

export default function Services() {
  const navigate = useNavigate();

  const box =
    "bg-gray-900 p-8 rounded-2xl border border-gray-700 transition-all duration-300 hover:border-pink-500/40 hover:scale-[1.02] hover:shadow-lg hover:shadow-pink-500/10";

  const seoBullets = [
    "Keyword Research & Competitor Analysis",
    "Technical SEO (Speed, Indexing, Structure)",
    "On-Page SEO Optimization",
    "Content Strategy & Blog Planning",
    "Backlink Building & Authority Growth",
    "Monthly SEO Reporting",
  ];

  const ppcBullets = [
    "Google Search & Display Ads",
    "Meta Ads Strategy (Facebook & Instagram)",
    "Funnel & Landing Page Optimization",
    "A/B Testing Creatives & Copy",
    "Retargeting & Lookalike Audiences",
    "ROAS Optimization",
  ];

  const socialBullets = [
    "Content Calendar Strategy",
    "Viral Reels & Short Videos",
    "Instagram Growth Strategy",
    "Engagement & Community Building",
    "Trend & Hashtag Research",
    "Brand Positioning Content",
  ];

  const contentBullets = [
    "SEO Blog Writing",
    "Website Copywriting",
    "Brand Storytelling",
    "Video Content Strategy",
    "Sales Funnel Copywriting",
    "Authority Building Content",
  ];

  const emailBullets = [
    "Automated Email Funnels",
    "Welcome & Nurture Sequences",
    "Abandoned Cart Recovery",
    "Promotional Campaigns",
    "Retention Strategy",
    "Conversion Copywriting",
  ];

  /* ---------- HERO ANIMATION ---------- */
  const [heroRef, heroVisible] = useReveal();

  return (
    <section className="relative py-28 px-6 bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:22px_22px] opacity-40"></div>

      {/* GLOW */}
      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-pink-500/20 blur-[160px] rounded-full"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-purple-500/20 blur-[160px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="text-center mb-28">

          {/* 🔥 ONLY HEADING ANIMATED */}
          <h1
            ref={heroRef}
            className={`
              text-5xl md:text-6xl font-semibold leading-[1.1]
              transition-all duration-1000 ease-out
              ${heroVisible
                ? "opacity-100 translate-y-0 blur-0 scale-100"
                : "opacity-0 translate-y-6 blur-md scale-95"
              }
            `}
          >
            Marketing That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Scales Brands
            </span>
          </h1>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            A performance-driven system designed to grow traffic, conversions, and revenue.
          </p>
        </div>

        {/* SEO */}
        <Section>
          <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

            <div>
              <h2 className="text-4xl font-semibold text-pink-400 mb-4">
                SEO Optimization
              </h2>

              <p className="text-gray-400 mb-6">
                We build long-term organic growth systems that improve rankings and drive consistent traffic.
              </p>

              <List bullets={seoBullets} />
            </div>

            <div className={box}>
              <p className="text-gray-300">
                📈 Result: <span className="text-pink-400 font-semibold">200%+ organic growth</span>
              </p>
            </div>

          </div>
        </Section>

        {/* PPC */}
        <Section>
          <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

            <div className={`order-2 md:order-1 ${box}`}>
              <p className="text-gray-300">
                High-ROI ad systems engineered for predictable revenue.
              </p>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-semibold text-purple-400 mb-4">
                Paid Advertising
              </h2>

              <p className="text-gray-400 mb-6">
                We design ad campaigns that maximize conversions and reduce acquisition cost.
              </p>

              <List bullets={ppcBullets} />
            </div>

          </div>
        </Section>

        {/* SOCIAL */}
        <Section>
          <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

            <div>
              <h2 className="text-4xl font-semibold text-pink-400 mb-4">
                Social Media Marketing
              </h2>

              <p className="text-gray-400 mb-6">
                Build authority and viral reach through content systems that scale.
              </p>

              <List bullets={socialBullets} />
            </div>

            <div className={box}>
              <p className="text-gray-300">
                📊 Result: Creators scaled to <span className="text-purple-400 font-semibold">100K+ followers</span>
              </p>
            </div>

          </div>
        </Section>

        {/* CONTENT */}
        <Section>
          <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

            <div className={`order-2 md:order-1 ${box}`}>
              <p className="text-gray-300">
                Strategic storytelling that builds trust and conversion intent.
              </p>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-semibold text-purple-400 mb-4">
                Content Marketing
              </h2>

              <p className="text-gray-400 mb-6">
                Content systems designed to position your brand as a market leader.
              </p>

              <List bullets={contentBullets} />
            </div>

          </div>
        </Section>

        {/* EMAIL */}
        <Section>
          <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

            <div>
              <h2 className="text-4xl font-semibold text-pink-400 mb-4">
                Email Marketing
              </h2>

              <p className="text-gray-400 mb-6">
                Turn leads into long-term customers with automated systems.
              </p>

              <List bullets={emailBullets} />
            </div>

            <div className={box}>
              <p className="text-gray-300">
                📈 Result: Increased customer lifetime value with automation systems.
              </p>
            </div>

          </div>
        </Section>

        {/* CTA */}
        <Section>
          <div className="text-center mt-32 bg-gray-900 p-12 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-semibold mb-4 text-purple-400">
              Ready to scale your business?
            </h2>

            <p className="text-gray-400 mb-6">
              Let’s build a performance system tailored to your brand.
            </p>

            <button
              onClick={() => navigate("/contact")}
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              Get Free Strategy Call
            </button>

          </div>
        </Section>

      </div>
    </section>
  );
}

/* ---------- LIST COMPONENT ---------- */
function List({ bullets }) {
  const [ref, visible] = useListReveal();

  return (
    <ul ref={ref} className="space-y-3">
      {bullets.map((item, i) => (
        <Bullet key={i} text={item} index={i} visible={visible} />
      ))}
    </ul>
  );
}