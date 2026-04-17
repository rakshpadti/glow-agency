import { useNavigate } from "react-router-dom";
import TeamCard from "../components/TeamCard";

export default function Team() {
  const navigate = useNavigate();

  const team = [
    {
      name: "Aarav Mehta",
      role: "Founder & Growth Strategist",
      bio: "Leads overall strategy and scaling frameworks. 8+ years in digital growth and performance marketing.",
      img: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Riya Sharma",
      role: "Creative Director",
      bio: "Designs high-converting brand experiences and visual identity systems for modern brands.",
      img: "https://i.pravatar.cc/150?img=32",
    },
    {
      name: "Karan Verma",
      role: "Performance Marketer",
      bio: "Specialist in paid ads, scaling campaigns to 3x–5x ROI using data-driven optimization.",
      img: "https://images.unsplash.com/photo-1676377630534-a08fd9778701",
    },
    {
      name: "Neha Kapoor",
      role: "SEO Specialist",
      bio: "Expert in organic growth, helping brands rank #1 on search engines with advanced SEO strategies.",
      img: "https://images.unsplash.com/photo-1688125289021-a620b162acce",
    },
    {
      name: "Rahul Nair",
      role: "Content Strategist",
      bio: "Creates viral content strategies that drive engagement, traffic, and audience growth.",
      img: "https://images.unsplash.com/photo-1667821507538-adaa1c23193a",
    },
    {
      name: "Ananya Iyer",
      role: "Social Media Manager",
      bio: "Builds powerful social presence through reels, trends, and community engagement.",
      img: "https://i.pravatar.cc/150?img=48",
    },
  ];

  return (
    <section className="py-24 px-6 bg-black">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Experts
            </span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Our team of strategists, designers, and marketers work together to
            deliver exceptional growth for your business. We combine creativity,
            data, and execution to get real results.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <TeamCard key={index} {...member} />
          ))}
        </div>

        {/* CTA SECTION */}
        <div className="mt-20 text-center bg-gray-900 p-10 rounded-2xl border border-purple-500/20">
          <h2 className="text-2xl font-semibold mb-4 text-purple-400">
            Want to work with us?
          </h2>

          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            We’re always looking for talented individuals who are passionate
            about marketing, design, and growth. Join our team and build
            something amazing.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Join Our Team
          </button>
        </div>

      </div>
    </section>
  );
}