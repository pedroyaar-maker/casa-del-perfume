
const SITE_PHONE = "573205513536";
const baseWhatsAppText = (name) => `Hola, vi la fragancia ${name} en el catálogo de Casa de Fragancias y quiero más información.`;

const womenProducts = [
  { title: "Whipped Delight Give Me Gourmand", category: "Mujer", image: "assets/mujer/mujer-1.jpeg", description: "Fragancia femenina de perfil dulce y elegante." },
  { title: "Toy 2 Bubble Gum", category: "Mujer", image: "assets/mujer/mujer-2.jpeg", description: "Una opción divertida, femenina y moderna." },
  { title: "Mallow Madness Give Me Gourmand", category: "Mujer", image: "assets/mujer/mujer-3.jpeg", description: "Dulce, llamativa y con estilo gourmand." },
  { title: "212 Heroes Forever Young", category: "Mujer", image: "assets/mujer/mujer-4.jpeg", description: "Presencia moderna con una vibra juvenil." },
  { title: "Vanilla Candy Rock Sugar", category: "Mujer", image: "assets/mujer/mujer-5.jpeg", description: "Toque vainillado y femenino." },
  { title: "Good Girl", category: "Mujer", image: "assets/mujer/mujer-6.jpeg", description: "Una fragancia icónica, intensa y sofisticada." },
  { title: "Good Girl Blush", category: "Mujer", image: "assets/mujer/mujer-7.jpeg", description: "Romántica, delicada y elegante." },
  { title: "Yum Yum", category: "Mujer", image: "assets/mujer/mujer-8.jpeg", description: "Dulce y femenina, con personalidad." },
  { title: "Very Good Girl", category: "Mujer", image: "assets/mujer/mujer-9.jpeg", description: "Presencia intensa y refinada." },
  { title: "Very Good Girl Glam", category: "Mujer", image: "assets/mujer/mujer-10.jpeg", description: "Estilo femenino, moderno y llamativo." },
  { title: "Berry On Top Give Me Gourmand", category: "Mujer", image: "assets/mujer/mujer-11.jpeg", description: "Dulce, frutal y muy especial." }
];

const menProducts = [
  { title: "Valentino Uomo Born in Roma", category: "Hombre", image: "assets/hombre/hombre-1.jpeg", description: "Opción elegante y actual." },
  { title: "Acqua di Giò Profumo", category: "Hombre", image: "assets/hombre/hombre-2.jpeg", description: "Clásico sofisticado con carácter." },
  { title: "Amber Oud", category: "Hombre", image: "assets/hombre/hombre-3.jpeg", description: "Intenso, cálido y distinguido." },
  { title: "Bleu de Chanel", category: "Hombre", image: "assets/hombre/hombre-4.jpeg", description: "Un perfume moderno y versátil." },
  { title: "Phantom", category: "Hombre", image: "assets/hombre/hombre-5.jpeg", description: "Moderno, juvenil y con personalidad." },
  { title: "Toy Boy", category: "Hombre", image: "assets/hombre/hombre-6.jpeg", description: "Atrevido y diferente." },
  { title: "Scandal Pour Homme Le Parfum", category: "Hombre", image: "assets/hombre/hombre-7.jpeg", description: "Potente y elegante." },
  { title: "Creed Green Irish Tweed", category: "Hombre", image: "assets/hombre/hombre-8.jpeg", description: "Refinado y con mucha presencia." },
  { title: "212 Men Heroes Forever Young", category: "Hombre", image: "assets/hombre/hombre-9.jpeg", description: "Estilo fresco y contemporáneo." },
  { title: "Creed Silver Mountain Water", category: "Hombre", image: "assets/hombre/hombre-10.jpeg", description: "Limpio, exclusivo y elegante." },
  { title: "Rabanne 1 Million Elixir", category: "Hombre", image: "assets/hombre/hombre-11.jpeg", description: "Dulce, intenso y lujoso." },
  { title: "Sauvage", category: "Hombre", image: "assets/hombre/hombre-12.jpeg", description: "Icónico, fresco y masculino." },
  { title: "Clinique Happy for Men", category: "Hombre", image: "assets/hombre/hombre-13.jpeg", description: "Fresco y fácil de usar." },
  { title: "Versace Eros", category: "Hombre", image: "assets/hombre/hombre-14.jpeg", description: "Seductor y vibrante." },
  { title: "Rabanne 1 Million Royal", category: "Hombre", image: "assets/hombre/hombre-15.jpeg", description: "Lujoso, poderoso y llamativo." },
  { title: "Sauvage Elixir", category: "Hombre", image: "assets/hombre/hombre-16.jpeg", description: "Profundo y muy elegante." },
  { title: "Valentino Uomo Born in Roma Intense", category: "Hombre", image: "assets/hombre/hombre-17.jpeg", description: "Moderno y con gran presencia." },
  { title: "Creed Aventus", category: "Hombre", image: "assets/hombre/hombre-18.jpeg", description: "Exclusivo y muy reconocido." },
  { title: "Azzaro Wanted Duo", category: "Hombre", image: "assets/hombre/hombre-19.jpeg", description: "Dos opciones con estilo masculino." },
  { title: "Louis Vuitton City of Stars", category: "Hombre", image: "assets/hombre/hombre-20.jpeg", description: "Toque exclusivo y refinado." },
  { title: "Creed Millésime Impérial", category: "Hombre", image: "assets/hombre/hombre-21.jpeg", description: "Sofisticado y elegante." },
  { title: "Valentino Uomo Born in Roma Intense", category: "Hombre", image: "assets/hombre/hombre-22.jpeg", description: "Intenso y moderno." },
  { title: "Acqua di Giò Profumo", category: "Hombre", image: "assets/hombre/hombre-23.jpeg", description: "Fresco, clásico y sofisticado." }
];

function waLink(name) {
  return `https://wa.me/${SITE_PHONE}?text=${encodeURIComponent(baseWhatsAppText(name))}`;
}
