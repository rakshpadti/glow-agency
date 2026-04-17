export default function TeamCard({ name, role, bio, img }) {
  return (
    <div className="relative bg-gray-900 rounded-2xl p-6 border border-pink-500/10 hover:border-pink-500 transition group overflow-hidden fade-in hover-glow">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-pink-500 to-purple-500 blur-2xl transition"></div>

      <div className="relative z-10 text-center">

        {/* IMAGE */}
        <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-purple-500 group-hover:scale-105 transition">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* NAME */}
        <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-pink-300 transition">
          {name}
        </h3>

        {/* ROLE */}
        <p className="text-pink-400 text-sm mb-3">
          {role}
        </p>

        {/* BIO */}
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          {bio}
        </p>

        {/* SOCIAL ICONS (premium feel) */}
        <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
          <span className="text-gray-500 hover:text-pink-400 cursor-pointer text-sm">
            🌐
          </span>
          <span className="text-gray-500 hover:text-purple-400 cursor-pointer text-sm">
            💼
          </span>
          <span className="text-gray-500 hover:text-pink-400 cursor-pointer text-sm">
            ✉️
          </span>
        </div>

      </div>
    </div>
  );
}