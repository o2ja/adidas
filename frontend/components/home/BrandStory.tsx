export default function BrandStory() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-adidas text-3xl md:text-4xl mb-6">
              Our Story
            </h2>
            <p className="text-adidas-gray-400 leading-relaxed mb-4">
              From the tracks to the streets, Adidas has been at the forefront of
              sport and style innovation for decades. Every product is designed with
              performance in mind, without compromising on style.
            </p>
            <p className="text-adidas-gray-400 leading-relaxed mb-6">
              Now with adiBot, finding your perfect pair is smarter than ever. Just
              tell us what you need, and let AI do the searching.
            </p>
            <a
              href="/style-builder"
              className="inline-block bg-adidas-black text-white px-8 py-3 font-semibold text-sm uppercase tracking-wide hover:bg-adidas-gray-600 transition-colors"
            >
              Build Your Style
            </a>
          </div>
          <div className="aspect-square rounded-lg overflow-hidden bg-adidas-gray-200">
            <img
              src="https://placehold.co/600x600/282C31/FFFFFF?text=ADIDAS+Story"
              alt="Adidas Story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
