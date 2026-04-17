export default function ClientLogos() {
  return (
    <section className="py-16 bg-black border-y border-pink-500/10 overflow-hidden">

      <div className="max-w-7xl mx-auto text-center mb-10">
        <p className="text-gray-400 text-sm uppercase tracking-widest">
          Trusted by fast-growing brands
        </p>
      </div>

      {/* SCROLLING LOGOS */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-16 animate-scroll whitespace-nowrap">

          {/* LOGOS */}
          <h3 className="text-gray-500 text-xl">Shopify</h3>
          <h3 className="text-gray-500 text-xl">Notion</h3>
          <h3 className="text-gray-500 text-xl">Slack</h3>
          <h3 className="text-gray-500 text-xl">Stripe</h3>
          <h3 className="text-gray-500 text-xl">Figma</h3>
          <h3 className="text-gray-500 text-xl">HubSpot</h3>

          {/* DUPLICATE (for infinite scroll) */}
          <h3 className="text-gray-500 text-xl">Shopify</h3>
          <h3 className="text-gray-500 text-xl">Notion</h3>
          <h3 className="text-gray-500 text-xl">Slack</h3>
          <h3 className="text-gray-500 text-xl">Stripe</h3>
          <h3 className="text-gray-500 text-xl">Figma</h3>
          <h3 className="text-gray-500 text-xl">HubSpot</h3>

        </div>
      </div>

    </section>
  );
}