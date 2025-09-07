"use client";
import { products } from "../data/products";
import Link from "next/link";

export default function ProductGrid() {
  console.log("ProductGrid loaded, products count =", products.length);
  return (
    <section className="section py-16 md:py-20">
      <h2 className="text-3xl md:text-4xl mb-2">Sélection premium ✨</h2>
      <p className="opacity-70 mb-8">Produits chargés : {products.length}</p>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => {
          const img = (p.images?.[0]) || "/images/product-placeholder.jpg";
          return (
            <div key={p.id} className="card">
              <Link href={`/products/${p.slug}`}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3">
                  <img src={img} alt={p.title} className="w-full h-full object-cover"
                       onError={(e)=>{ e.currentTarget.src="/images/product-placeholder.jpg"; }}/>
                </div>
              </Link>
              <div className="flex items-center justify-between">
                <div className="font-medium">{p.title}</div>
                <div className="opacity-90">{p.price}€</div>
              </div>
              <Link href={`/products/${p.slug}`}>
                <button className="btn mt-4 w-full">Voir le produit</button>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
