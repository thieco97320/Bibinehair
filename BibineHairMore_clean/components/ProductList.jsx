"use client";
import Link from "next/link";

export default function ProductList({ items = [] }) {
  if (!items.length) return <p>Aucun produit pour cette catégorie.</p>;
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map(p => (
        <div key={p.id} className="border rounded-xl p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-3">
            <img src={p.images?.[0] || "/images/product-placeholder.jpg"} alt={p.title}
                 className="absolute inset-0 w-full h-full object-cover object-center" />
          </div>
          <div className="flex items-center justify-between">
            <div className="font-medium">{p.title}</div>
            <div className="opacity-90">{p.price}€</div>
          </div>
          <Link href={`/products/${p.slug}`} className="inline-block mt-3 px-4 py-2 rounded bg-black text-white">
            Voir le produit
          </Link>
        </div>
      ))}
    </div>
  );
}
