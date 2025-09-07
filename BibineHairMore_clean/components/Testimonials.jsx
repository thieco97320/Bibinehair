export default function Testimonials(){
  const items = [
    { name:"Nadia", text:"Qualité incroyable, texture douce et volume parfait. J’adore !"},
    { name:"Mélissa", text:"Livraison rapide en DOM et service au top."},
    { name:"Sabrina", text:"La perruque la plus naturelle que j’ai portée."}
  ];
  return (
    <section className="section py-16 md:py-20">
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t) => (
          <div key={t.name} className="card">
            <div className="text-lg font-serif mb-2">“{t.text}”</div>
            <div className="text-sm opacity-70">— {t.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
