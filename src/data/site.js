/**
 * Konfigurasi global situs, identitas brand, galeri, dan kredit foto Torte Coffee.
 * Single source of truth untuk seluruh halaman.
 */

export const SITE = {
  name: "Torte Coffee",
  shortName: "torte",
  tagline: "More Calm and Focus",
  subTagline: "Wandering with Torte today",
  hashtag: "#TORTETODAY",
  city: "Yogyakarta",
  hoursLabel: "Buka 24 jam setiap hari",
  priceRange: "Rp10.000 - Rp29.000",
  year: 2026,
  description:
    "Torte Coffee, teman singgah 24 jam di Yogyakarta untuk nugas, WFC, dan santai. More calm and focus: Wi-Fi gratis, stop kontak di setiap meja, kopi mulai 15 ribu, Certified Halal."
};

export const SOCIAL = {
  instagram: {
    handle: "@torte.coffee",
    url: "https://www.instagram.com/torte.coffee/",
    stats: "286 kiriman · 5.574 pengikut"
  },
  linktree: {
    label: "linktr.ee/tortespace",
    url: "https://linktr.ee/tortespace"
  }
};

export const HALAL = {
  certId: "ID33110035266021125",
  label: "Certified Halal Indonesia",
  description:
    "Pesan apa pun dengan tenang. Torte Coffee sudah Certified Halal, jadi teman singgahmu aman dinikmati siapa saja, kapan saja."
};

export const CREATOR = {
  name: "Ibrahim",
  email: "ibrahim14102914@gmail.com"
};

export const IG_GALLERY = [
  {
    src: "./assets/images/gallery/ig-torte-latte.jpg",
    alt: "Segelas es kopi susu berlapis dengan es batu di atas meja kayu",
    tag: "Torte Latte 27K",
    href: SOCIAL.instagram.url
  },
  {
    src: "./assets/images/gallery/ig-matcha-float.jpg",
    alt: "Segelas es matcha latte hijau berlapis susu di bawah sinar matahari",
    tag: "Rich Matcha Float 28K",
    href: SOCIAL.instagram.url
  },
  {
    src: "./assets/images/gallery/ig-croissant-cheese.jpg",
    alt: "Etalase pastry berisi croissant keemasan dan aneka roti",
    tag: "Croissant Cheese 24K",
    href: SOCIAL.instagram.url
  }
];

export const STORY_GALLERY = [
  {
    className: "story-figure--lead",
    src: "./assets/images/story/jakal.webp",
    alt: "Tiga teman tersenyum sambil memegang minuman di Torte Coffee Jakal",
    caption: "Tawa di Jakal",
    creditUrl: "https://www.instagram.com/p/DPoMlwMj1JW/"
  },
  {
    className: "story-figure--wide",
    src: "./assets/images/story/ngobrol.webp",
    alt: "Dua pelanggan tertawa sambil mengangkat gelas kopi di Torte Coffee",
    caption: "Ngobrol tanpa buru-buru",
    creditUrl: "https://www.instagram.com/p/DPTlroqj-9Q/"
  },
  {
    className: "story-figure--counter",
    src: "./assets/images/story/counter.webp",
    alt: "Pelanggan dilayani barista di counter Torte Coffee",
    caption: "Disambut di counter",
    creditUrl: "https://www.instagram.com/p/Da7hvOWjWa7/"
  },
  {
    className: "story-figure--demangan",
    src: "./assets/images/story/demangan.webp",
    alt: "Dua gelas kopi di atas meja kayu Torte Coffee Demangan",
    caption: "Jeda di Demangan",
    creditUrl: "https://www.instagram.com/p/DQttq0Zknch/"
  },
  {
    className: "story-figure--taman",
    src: "./assets/images/story/taman-siswa.webp",
    alt: "Suasana ruang dan counter Torte Coffee Taman Siswa",
    caption: "Ruang singgah Taman Siswa",
    creditUrl: "https://www.instagram.com/p/DRPMKG6kk5I/"
  }
];

export const PHOTO_CREDITS = {
  hero: {
    label: "@torte.coffee",
    url: "https://www.instagram.com/p/DYzRVynjfnd/"
  },
  menu: [
    { label: "Torte Latte, Latte & Americano", url: "https://www.instagram.com/p/DQttq0Zknch/" },
    { label: "Creamy Butterscotch", url: "https://www.instagram.com/p/DcvZgLODGGq/" },
    { label: "Rich Matcha Float", url: "https://www.instagram.com/p/DTnHQ7UEZ-k/" },
    { label: "Matcha Latte", url: "https://www.instagram.com/p/DLSHGkxPxni/" },
    { label: "Milk Tea Series", url: "https://www.instagram.com/p/Dds9C2gjSma/" },
    { label: "Fresh Tea Series", url: "https://www.instagram.com/p/Dds5lY3D0Hj/" },
    { label: "Milk Tea Cloud & Fresh Tea Cloud", url: "https://www.instagram.com/p/Dds78RCge59/" },
    { label: "Croissant Cheese", url: "https://www.instagram.com/p/DOI62RpDxiF/" }
  ],
  story: STORY_GALLERY.map(({ caption, creditUrl }) => ({ label: caption, url: creditUrl }))
};

export const STORY_TIMELINE = [
  {
    title: "Singgah",
    description: "Datang kapan saja, bahkan dini hari.",
    icon: "pin"
  },
  {
    title: "Bernapas",
    description: "Pesan minuman favorit, atur napas sebentar.",
    icon: "waves"
  },
  {
    title: "Fokus",
    description: "Satu tugas, satu teguk, satu langkah.",
    icon: "target"
  },
  {
    title: "Sampai",
    description: "Pulang dengan selesai, bukan sekadar lelah.",
    icon: "turtle"
  }
];

export const STORY_PRINCIPLES = [
  {
    title: "Menemani, bukan mengusir",
    description: "Buka 24 jam setiap hari, supaya tidak ada momen diusir karena kafe mau tutup."
  },
  {
    title: "Ruang yang siap kerja",
    description: "Wi-Fi gratis dan stop kontak di setiap meja, untuk nugas dan WFC tanpa berebut baterai."
  },
  {
    title: "Harga yang ramah langkahmu",
    description: "Kopi mulai 15K, Today's Favourite 21K, Mood Booster Gen-Z 18K di seluruh cabang."
  },
  {
    title: "Tenang di setiap teguk",
    description: `Certified Halal ${HALAL.certId}, dan bebas bawa makanan luar.`
  }
];
