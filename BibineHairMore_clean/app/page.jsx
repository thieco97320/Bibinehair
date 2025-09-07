import Hero from "../components/Hero";

export default function Page() {
  return (
    <main>
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-2">Accueil</h2>
        <p className="opacity-80">Si vous voyez cette section, le site est bien rendu ✨</p>
      </section>
    </main>
  );
}
