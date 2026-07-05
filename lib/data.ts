import { Product, Category } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "living-room",
    name: "Ruang Tamu",
    count: 3,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "bedroom",
    name: "Kamar Tidur",
    count: 4,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "dining-room",
    name: "Ruang Makan",
    count: 3,
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "workspace",
    name: "Ruang Kerja",
    count: 3,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "lighting",
    name: "Pencahayaan",
    count: 3,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Sofa Minimalis Elysian",
    description: "Sofa modular dengan estetika modern-klasik. Menggunakan kain boucle premium yang lembut di kulit, kerangka kayu jati solid yang kokoh, dan busa berdensitas tinggi untuk kenyamanan maksimal sepanjang hari.",
    price: 14500000,
    rating: 4.9,
    reviewsCount: 24,
    category: "living-room",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "240cm x 95cm x 75cm",
    material: "Kerangka Jati Solid, Kain Boucle Premium, Busa High-Density",
    colors: [
      { name: "Off-White", hex: "#f5f5f0" },
      { name: "Oatmeal", hex: "#e0dcd3" },
      { name: "Charcoal", hex: "#3b3c36" }
    ],
    stock: 5,
    featured: true,
    reviews: [
      {
        id: "r1",
        author: "Adrian S.",
        rating: 5,
        text: "Sangat elegan! Bahan boucle-nya sangat halus dan empuk sekali. Pengiriman cepat dan rapi.",
        date: "2026-05-15"
      },
      {
        id: "r2",
        author: "Nadia W.",
        rating: 5,
        text: "Desain minimalis yang membuat ruang tamu saya terlihat berkali-kali lipat lebih mewah.",
        date: "2026-05-20"
      }
    ]
  },
  {
    id: "2",
    name: "Kursi Makan Kayu Jati Aura",
    description: "Kursi makan berdesain mid-century modern yang anggun. Dibuat dengan tangan dari kayu jati pilihan dengan dudukan anyaman rotan alami yang bernapas dan ergonomis.",
    price: 2850000,
    rating: 4.8,
    reviewsCount: 18,
    category: "dining-room",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "52cm x 55cm x 82cm",
    material: "Kayu Jati Solid Grid A, Anyaman Rotan Alami",
    colors: [
      { name: "Natural Teak", hex: "#b8860b" },
      { name: "Dark Walnut", hex: "#4b3621" }
    ],
    stock: 12,
    featured: true,
    reviews: [
      {
        id: "r3",
        author: "Hendry P.",
        rating: 4,
        text: "Kualitas kayu sangat kokoh, anyaman rotannya rapi. Sangat nyaman untuk duduk lama saat makan malam.",
        date: "2026-06-02"
      }
    ]
  },
  {
    id: "3",
    name: "Lampu Meja Keramik Aura",
    description: "Lampu meja dengan basis keramik bertekstur kasar buatan pengrajin lokal dan kap lampu dari linen alami. Memberikan pencahayaan hangat dan menenangkan untuk sudut ruangan Anda.",
    price: 1850000,
    rating: 4.7,
    reviewsCount: 15,
    category: "lighting",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "Diameter 30cm x Tinggi 55cm",
    material: "Keramik Bertekstur, Kap Linen Alami",
    colors: [
      { name: "Terracotta Sand", hex: "#d2b48c" },
      { name: "Chalk White", hex: "#faf9f6" }
    ],
    stock: 8,
    featured: true
  },
  {
    id: "4",
    name: "Meja Kerja Kayu Oak Noir",
    description: "Meja kerja minimalis dengan sudut halus dan laci tersembunyi yang elegan. Dibuat menggunakan kayu oak premium berkelanjutan dengan finishing matte hitam arang yang memperlihatkan serat kayu asli.",
    price: 8900000,
    rating: 4.9,
    reviewsCount: 9,
    category: "workspace",
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "140cm x 65cm x 75cm",
    material: "Kayu Oak Solid, Finishing Matte Noir Ekstra Protektif",
    colors: [
      { name: "Charcoal Black", hex: "#1f2022" },
      { name: "Natural Oak", hex: "#e3cbb0" }
    ],
    stock: 4,
    featured: true
  },
  {
    id: "5",
    name: "Tempat Tidur Minimalis Solace",
    description: "Kerangka tempat tidur dengan siluet melayang (floating bed frame) yang estetik. Dilengkapi dengan sandaran berlapis kain linen empuk berwarna gandum yang menyempurnakan suasana damai kamar tidur Anda.",
    price: 18500000,
    rating: 5.0,
    reviewsCount: 11,
    category: "bedroom",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "200cm x 220cm x 110cm (King Size)",
    material: "Struktur Kayu Mahoni, Sandaran Linen Gandum Premium",
    colors: [
      { name: "Wheat Linen", hex: "#ebdcb9" },
      { name: "Slate Grey", hex: "#708090" }
    ],
    stock: 3,
    featured: false
  },
  {
    id: "6",
    name: "Meja Kopi Batu Travertine",
    description: "Meja kopi pahatan batu travertine murni dari Italia. Desain geometris monumental dengan urat alami berlubang khas travertine yang mengekspresikan seni bumi alami di ruang tamu Anda.",
    price: 11200000,
    rating: 4.8,
    reviewsCount: 7,
    category: "living-room",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "90cm x 90cm x 38cm",
    material: "Travertine Murni Import Italia, Lapisan Matte Sealant",
    colors: [
      { name: "Ivory Travertine", hex: "#eadeca" }
    ],
    stock: 2,
    featured: false
  },
  {
    id: "9",
    name: "Meja Makan Oval Marmer Carrara",
    description: "Meja makan oval elegan dengan permukaan marmer Carrara asli dari Italia yang memiliki urat abu keabuan khas. Kaki berbentuk taper lancip dari kayu beech solid memberikan keseimbangan visual antara berat batu dan ringannya kayu alami.",
    price: 31500000,
    rating: 4.9,
    reviewsCount: 8,
    category: "dining-room",
    images: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "200cm x 100cm x 76cm (untuk 6-8 orang)",
    material: "Marmer Carrara Italia, Kaki Kayu Beech Solid Finishing Natural",
    colors: [
      { name: "Carrara White", hex: "#f0ece8" }
    ],
    stock: 2,
    featured: true,
    reviews: [
      {
        id: "r9a",
        author: "Dewi K.",
        rating: 5,
        text: "Mejanya sungguh memukau! Marmernya terasa dingin dan terlihat sangat premium. Jadi pusat perhatian saat menerima tamu.",
        date: "2026-05-28"
      },
      {
        id: "r9b",
        author: "Toni H.",
        rating: 5,
        text: "Pengiriman sangat hati-hati dan terpacking dengan sempurna. Marmer tidak retak sedikit pun. Puas sekali!",
        date: "2026-06-12"
      }
    ]
  },
  {
    id: "10",
    name: "Kursi Ergonomis Karya Pro",
    description: "Kursi kerja ergonomis premium untuk produktivitas maksimal sepanjang hari. Dilengkapi dengan sandaran lumbar adjustable, armrest 4D, headrest berbahan busa memory foam, dan mekanisme recline presisi Swiss untuk postur tubuh yang sempurna.",
    price: 7200000,
    rating: 4.7,
    reviewsCount: 32,
    category: "workspace",
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "66cm x 66cm x 110-120cm (adjustable)",
    material: "Mesh Breathable Premium, Bingkai Aluminium, Busa Memory Foam",
    colors: [
      { name: "Midnight Black", hex: "#1a1a1a" },
      { name: "Warm Grey", hex: "#6b6b6b" }
    ],
    stock: 9,
    featured: true,
    reviews: [
      {
        id: "r10a",
        author: "Eko W.",
        rating: 5,
        text: "Kerja dari rumah jadi jauh lebih nyaman. Sakit punggung yang selama ini saya rasakan langsung hilang setelah pakai kursi ini.",
        date: "2026-06-01"
      },
      {
        id: "r10b",
        author: "Sinta L.",
        rating: 4,
        text: "Kualitas sangat premium, mesh-nya terasa breathable dan tidak panas. Proses perakitannya juga mudah sekali.",
        date: "2026-06-15"
      }
    ]
  },
  {
    id: "11",
    name: "Lampu Gantung Rattan Halo",
    description: "Lampu gantung berbentuk lingkaran artistik dari rotan anyaman tangan yang memberikan pola bayangan cahaya yang dramatis dan hangat di langit-langit ruangan. Cocok untuk ruang makan, dapur, maupun area teras yang ingin memberikan nuansa bohemian-tropis.",
    price: 2350000,
    rating: 4.6,
    reviewsCount: 27,
    category: "lighting",
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000"
    ],
    dimensions: "Diameter 60cm x Tinggi Total 120cm (kabel adjustable)",
    material: "Rotan Anyaman Tangan, Fitting E27 Universal, Kabel Tekstil Antik",
    colors: [
      { name: "Natural Honey", hex: "#c8a264" },
      { name: "Bleached White", hex: "#f5f0e8" }
    ],
    stock: 11,
    featured: false,
    reviews: [
      {
        id: "r11a",
        author: "Maya P.",
        rating: 5,
        text: "Lampu ini sungguh cantik! Bayangan yang dipancarkan ke langit-langit sangat artistik. Banyak tamu yang memuji.",
        date: "2026-05-25"
      }
    ]
  },
];
