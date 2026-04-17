import { Link } from "react-router-dom";

export default function CaseCard({ title, industry, result, desc, id }) {
  return (
    <div className="relative bg-gray-900 p-6 rounded-2xl border border-pink-500/10 hover:border-pink-500 transition group overflow-hidden fade-in hover-glow">

      {/* GLOW BACKGROUND */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-pink-500 to-purple-500 blur-2xl transition"></div>

      <div className="relative z-10">

        {/* INDUSTRY TAG */}
        <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">
          {industry}
        </p>

        {/* TITLE */}
        <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-pink-300 transition">
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-gray-400 mb-4 text-sm leading-relaxed">
          {desc}
        </p>

        {/* RESULT BADGE */}
        <div className="mb-5">
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full shadow-md">
            {result}
          </span>
        </div>

        {/* LINK */}
        <Link
          to={`/casestudy/${id}`}
          className="inline-block text-sm text-pink-400 group-hover:underline"
        >
          View Case Study →
        </Link>

      </div>
    </div>
  );
}