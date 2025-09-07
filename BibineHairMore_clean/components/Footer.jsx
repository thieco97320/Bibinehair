export default function Footer(){
  return (
    <footer className="section py-12 border-t border-white/10 mt-12">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="opacity-80">
          <div className="text-lg font-serif">Bibine Hair and More</div>
          <div className="text-sm mt-1 opacity-70">Luxurious length & volume</div>
        </div>
        <div className="text-sm opacity-80">
          Paiements sécurisés • Livraison rapide DOM/TOM • Retours faciles
        </div>
        <div className="text-sm opacity-60 md:text-right">
          © {new Date().getFullYear()} Bibine Hair and More. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
