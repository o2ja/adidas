import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative bg-adidas-gray-600 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://placehold.co/1920x800/1A1C1F/FFFFFF?text=ADIDAS)",
          mixBlendMode: "overlay",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 py-32 md:py-48">
        <h1 className="font-adidas text-5xl md:text-7xl lg:text-8xl text-white leading-none">
          IMPOSSIBLE
          <br />
          IS NOTHING
        </h1>
        <p className="mt-6 text-lg md:text-xl text-adidas-gray-200 max-w-lg">
          Discover sport & style with adiBot — your AI shopping assistant.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/products?gender=men"
            className="bg-white text-black px-8 py-3 font-semibold text-sm uppercase tracking-wide hover:bg-adidas-gray-200 transition-colors"
          >
            Shop Men
          </Link>
          <Link
            href="/products?gender=women"
            className="bg-transparent text-white border-2 border-white px-8 py-3 font-semibold text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
          >
            Shop Women
          </Link>
        </div>
      </div>
    </section>
  );
}
