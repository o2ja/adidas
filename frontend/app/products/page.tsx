import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductsContent from "./ProductsContent";

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-adidas text-3xl md:text-4xl mb-8">Products</h1>
        <Suspense fallback={<div className="text-center py-16 text-adidas-gray-400">Loading...</div>}>
          <ProductsContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
