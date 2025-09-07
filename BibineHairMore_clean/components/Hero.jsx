"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full">
      <div className="hidden md:block relative aspect-[16/9] w-full">
        <Image src="/images/hero.jpg" alt="Hero desktop" fill priority style={{ objectFit: "cover", objectPosition: "center" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[#D4AF37] drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]">
            Bibine Hair &amp; More
          </h1>
        </div>
      </div>
      <div className="block md:hidden relative aspect-[9/16] w-full">
        <Image src="/images/hero-portrait.jpg" alt="Hero mobile" fill priority style={{ objectFit: "cover", objectPosition: "center" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-[#D4AF37] drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]">
            Bibine Hair &amp; More
          </h1>
        </div>
      </div>
    </section>
  );
}
