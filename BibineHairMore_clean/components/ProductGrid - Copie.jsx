// Catalogue Bibine Hair & More — 9 produits (images premium)
//
// Placez les images dans: public/images/catalog/
// Noms attendus: perruque-demi-tete.jpg, kinky-curly.jpg, bob-13x4.jpg, bandeau.jpg,
//                 bonnet-soie.jpg, elastique-perruque.jpg, peigne-chauffant.jpg,
//                 bijoux.jpg, gloss-levres.jpg
//
// Astuce: vous pouvez ajuster prix/stock/desc librement.

export const products = [
  {
    id: "p01",
    slug: "perruque-demi-tete",
    title: "Perruque demi-tête – Human Hair",
    price: 179,
    lengthInches: 18,
    texture: "Curly",
    color: "Natural Black (#1B)",
    stock: 20,
    images: ["/images/catalog/perruque-demi-tete.jpg"],
    short: "Half wig glueless avec drawstring, volume naturel.",
    description: "Perruque demi-tête 100% cheveux humains. Pose rapide, effet naturel pour styles quotidiens."
  },
  {
    id: "p02",
    slug: "kinky-curly",
    title: "Kinky Curly (Glueless) – 14/16/20\"",
    price: 219,
    lengthInches: 16,
    texture: "Kinky Curly",
    color: "Natural Black (#1B)",
    stock: 18,
    images: ["/images/catalog/kinky-curly.jpg"],
    short: "Boucles serrées 4C, hairline naturelle.",
    description: "Lace front HD glueless, 150–180% densité. Look afro-chic avec définition durable."
  },
  {
    id: "p03",
    slug: "bob-13x4",
    title: "Bob Lisse 13x4 – 14\"",
    price: 199,
    lengthInches: 14,
    texture: "Straight",
    color: "Natural Black (#1B)",
    stock: 25,
    images: ["/images/catalog/bob-13x4.jpg"],
    short: "Carré lisse, raie libre, rendu salon.",
    description: "Lace 13x4 transparente, fibres 100% humaines Remy. Idéal pour un look net et premium."
  },
  {
    id: "p04",
    slug: "bandeau-wig",
    title: "Perruque Bandeau – Human Hair",
    price: 169,
    lengthInches: 18,
    texture: "Body Wave",
    color: "Natural Black (#1B)",
    stock: 30,
    images: ["/images/catalog/bandeau.jpg"],
    short: "Headband wig à enfiler, zéro colle.",
    description: "Confort maximal, ajustement sécurisé. Parfait pour protective styles et sport."
  },
  {
    id: "p05",
    slug: "bonnet-soie",
    title: "Bonnet en Soie – Luxe",
    price: 24,
    lengthInches: null,
    texture: "—",
    color: "Noir / Champagne",
    stock: 60,
    images: ["/images/catalog/bonnet-soie.jpg"],
    short: "Protège les cheveux et la lace pendant la nuit.",
    description: "Soie/satin double épaisseur, cordon ajustable. Préserve hydratation et boucles."
  },
  {
    id: "p06",
    slug: "elastique-perruque",
    title: "Élastique pour Perruques (Wig Band)",
    price: 9,
    lengthInches: null,
    texture: "—",
    color: "Noir",
    stock: 100,
    images: ["/images/catalog/elastique-perruque.jpg"],
    short: "Bande fondue (melting band) pour fixation clean.",
    description: "Bande élastique douce avec velcro. Aide à poser la lace et fondre la hairline."
  },
  {
    id: "p07",
    slug: "peigne-chauffant",
    title: "Peigne Chauffant Professionnel",
    price: 39,
    lengthInches: null,
    texture: "—",
    color: "Noir/Or",
    stock: 40,
    images: ["/images/catalog/peigne-chauffant.jpg"],
    short: "Lissage racines et finition salon.",
    description: "Peigne céramique, contrôle de température, câble rotatif. Parfait pour perruques et leave-out."
  },
  {
    id: "p08",
    slug: "bijoux-fantaisie",
    title: "Bijoux Fantaisie – Boucles d’oreilles",
    price: 14,
    lengthInches: null,
    texture: "—",
    color: "Doré",
    stock: 80,
    images: ["/images/catalog/bijoux.jpg"],
    short: "Créoles tressées dorées, touche chic.",
    description: "Alliage hypoallergénique, fermoir sécurisé. Accessoire parfait pour sublimer vos looks."
  },
  {
    id: "p09",
    slug: "gloss-levres",
    title: "Gloss Lèvres – Transparent",
    price: 12,
    lengthInches: null,
    texture: "—",
    color: "Transparent",
    stock: 90,
    images: ["/images/catalog/gloss-levres.jpg"],
    short: "Finition brillante non-collante.",
    description: "Formule hydratante, brillance miroir. À porter seul ou par-dessus un crayon/rouge."
  }
];

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug);
}
