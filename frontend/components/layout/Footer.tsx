export default function Footer() {
  return (
    <footer className="bg-adidas-black text-adidas-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-bold tracking-tighter font-adidas">ADIDAS</span>
            <p className="mt-2 text-sm text-adidas-gray-400">
              Discover sport & style with adiBot.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wide mb-3">Products</h4>
            <ul className="space-y-2 text-sm text-adidas-gray-400">
              <li><a href="/products?category=running" className="hover:text-white transition-colors">Running</a></li>
              <li><a href="/products?category=lifestyle" className="hover:text-white transition-colors">Lifestyle</a></li>
              <li><a href="/products?category=training" className="hover:text-white transition-colors">Training</a></li>
              <li><a href="/products?category=originals" className="hover:text-white transition-colors">Originals</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wide mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-adidas-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wide mb-3">Follow Us</h4>
            <ul className="space-y-2 text-sm text-adidas-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-adidas-gray-600 mt-8 pt-8 text-center text-sm text-adidas-gray-400">
          &copy; {new Date().getFullYear()} Adidas AI Shopping Experience. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
