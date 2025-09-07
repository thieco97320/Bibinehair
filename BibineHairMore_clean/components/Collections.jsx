"use client";
import Link from "next/link";

const collections = [
  { title: "Perruques",  image: "/images/collections/perruques.jpg",   link: "/collections/perruques" },
  { title: "Accessoires",image: "/images/collections/accessoires.jpg", link: "/collections/accessoires" },
  { title: "Beauté",     image: "/images/collections/beaute.jpg",      link: "/collections/beaute" },
];

export default function Collections() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Collections</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((c) => (
            <Link key={c.title} href={c.link} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <img
                  src={c.image}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-4 text-white text-lg font-semibold drop-shadow">
                  {c.title}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
