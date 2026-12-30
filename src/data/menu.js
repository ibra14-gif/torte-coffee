/**
 * Data kategori, promo resmi, menu unggulan, dan seluruh daftar menu Torte Coffee.
 * Harga disimpan sebagai angka (rupiah) sekaligus label ringkas ("27K") untuk
 * pengurutan harga dan perhitungan estimasi pesanan.
 */

export const CATEGORIES = [
  {
    id: "kopi",
    label: "Kopi",
    subtitle: "Klasik sampai signature, mulai 15K."
  },
  {
    id: "nonkopi",
    label: "Non-kopi",
    subtitle: "Matcha, cokelat, dan milkshake yang creamy."
  },
  {
    id: "teh",
    label: "Teh",
    subtitle: "Teh artisan enam pilihan, dari Osmanthus sampai Da Hong Pao."
  },
  {
    id: "camilan",
    label: "Camilan & Add On",
    subtitle: "Pasangan wajib kopimu."
  }
];

export const PROMOS = [
  {
    id: "todays-favourite",
    tone: "teal",
    title: "Today's Favourite",
    priceNumber: 21,
    priceUnit: "K",
    note: "Reg · Large 25K khusus dine in",
    description: "Sembilan favorit, satu harga ramah. Belum termasuk pajak.",
    items: [
      "Vanilla Latte",
      "Popcorn Latte",
      "Sea Salt Butterscotch",
      "Caramel Macchiato",
      "Earl Grey Milk Tea",
      "Americano Lychee",
      "Americano Mango",
      "Matcha Biscuit",
      "Matcha Strawberry Cream"
    ]
  },
  {
    id: "mood-booster",
    tone: "berry",
    title: "Mood Booster Gen-Z",
    priceNumber: 18,
    priceUnit: "K",
    note: "di seluruh cabang",
    description: "Empat latte penyemangat, harga pelajar.",
    items: [
      "Tiramisu Latte",
      "Cashew Nut Latte",
      "Coconut Latte",
      "Cinnamon Latte"
    ]
  }
];

export const FEATURED_NAMES = [
  "Torte Latte",
  "Creamy Butterscotch",
  "Rich Matcha Float",
  "Lychee Rose Americano"
];

export const MENU_ITEMS = [
  /* ---------- Kopi: Coffee ---------- */
  {
    id: "espresso",
    name: "Espresso",
    price: 15000,
    priceLabel: "15K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "americano-long-black",
    name: "Americano / Long Black",
    price: 20000,
    priceLabel: "20K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/americano.webp",
    alt: "Segelas es kopi hitam Torte dipegang di atas meja kayu"
  },
  {
    id: "piccolo",
    name: "Piccolo",
    price: 23000,
    priceLabel: "23K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "magic",
    name: "Magic",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "flat-white",
    name: "Flat White",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "latte",
    name: "Latte",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/latte.webp",
    alt: "Segelas es kopi susu Torte di meja kayu"
  },
  {
    id: "classic-affogato",
    name: "Classic Affogato",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee"
  },
  {
    id: "split-shot",
    name: "Split Shot",
    price: 28000,
    priceLabel: "28K",
    category: "kopi",
    group: "Coffee"
  },

  /* ---------- Kopi: Signature Coffee ---------- */
  {
    id: "torte-latte",
    name: "Torte Latte",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Signature Coffee",
    badge: "Signature",
    image: "./assets/images/menu/torte-latte.webp",
    alt: "Dua gelas es kopi Torte di meja kayu cabang Demangan",
    description: "Signature Torte. Creamy, seimbang, setia sampai halaman terakhir."
  },
  {
    id: "java-nira",
    name: "Java Nira",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Signature Coffee"
  },
  {
    id: "torte-mocha-malt",
    name: "Torte Mocha Malt",
    price: 28000,
    priceLabel: "28K",
    category: "kopi",
    group: "Signature Coffee"
  },
  {
    id: "creamy-butterscotch",
    name: "Creamy Butterscotch",
    price: 29000,
    priceLabel: "29K",
    category: "kopi",
    group: "Signature Coffee",
    badge: "Signature",
    image: "./assets/images/menu/creamy-butterscotch.webp",
    alt: "Tangan memegang segelas es kopi signature Torte berlatar biru",
    description: "Manis gurih karamel. Sekali coba, susah pindah."
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel",
    price: 29000,
    priceLabel: "29K",
    category: "kopi",
    group: "Signature Coffee"
  },
  {
    id: "pistachio-latte",
    name: "Pistachio Latte",
    price: 29000,
    priceLabel: "29K",
    category: "kopi",
    group: "Signature Coffee"
  },

  /* ---------- Non-kopi: Milk Base ---------- */
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: 27000,
    priceLabel: "27K",
    category: "nonkopi",
    group: "Milk Base",
    image: "./assets/images/menu/matcha-latte.webp",
    alt: "Cup es matcha Torte dipegang di dalam kafe"
  },
  {
    id: "chocolate-cioccolatta",
    name: "Chocolate / Cioccolatta",
    price: 27000,
    priceLabel: "27K",
    category: "nonkopi",
    group: "Milk Base"
  },
  {
    id: "choco-butter-cookies",
    name: "Choco Butter Cookies",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Milk Base"
  },
  {
    id: "matcha-pistachio-latte",
    name: "Matcha Pistachio Latte",
    price: 29000,
    priceLabel: "29K",
    category: "nonkopi",
    group: "Milk Base"
  },
  {
    id: "chocolate-pistachio",
    name: "Chocolate Pistachio",
    price: 29000,
    priceLabel: "29K",
    category: "nonkopi",
    group: "Milk Base"
  },
  {
    id: "chocolate-salted-caramel",
    name: "Chocolate Salted Caramel",
    price: 29000,
    priceLabel: "29K",
    category: "nonkopi",
    group: "Milk Base"
  },

  /* ---------- Non-kopi: Ice Blend & Milkshake ---------- */
  {
    id: "rich-matcha-float",
    name: "Rich Matcha Float",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake",
    badge: "Ice Blend",
    image: "./assets/images/menu/rich-matcha-float.webp",
    alt: "Segelas es matcha hijau Torte dipegang tangan",
    description: "Matcha pekat, float creamy. Segar tanpa drama."
  },
  {
    id: "strawberry-crush",
    name: "Strawberry Crush",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake"
  },
  {
    id: "torte-frappe",
    name: "Torte Frappe",
    price: 29000,
    priceLabel: "29K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake"
  },
  {
    id: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake",
    badge: "Milkshake",
    image: "./assets/images/menu/strawberry-cheesecake.webp",
    alt: "Ilustrasi milkshake stroberi pink dengan whipped cream dan stroberi segar",
    description: "Stroberi rasa cheesecake. Manisnya pas buat rehat."
  },
  {
    id: "choco-cookies",
    name: "Choco Cookies",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake"
  },
  {
    id: "vanilla-biscuit",
    name: "Vanilla Biscuit",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Ice Blend & Milkshake"
  },

  /* ---------- Non-kopi: Signature Drinks ---------- */
  {
    id: "dirty-matcha",
    name: "Dirty Matcha",
    price: 27000,
    priceLabel: "27K",
    category: "nonkopi",
    group: "Signature Drinks"
  },
  {
    id: "lychee-rose-americano",
    name: "Lychee Rose Americano",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Signature Drinks",
    badge: "Signature Drink",
    image: "./assets/images/menu/lychee-rose-americano.webp",
    alt: "Ilustrasi minuman es leci dengan kelopak mawar dan daun mint di latar turquoise",
    description: "Americano bertemu leci dan mawar. Ringan, wangi, segar."
  },
  {
    id: "choco-butter-cookie",
    name: "Choco Butter Cookie",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Signature Drinks"
  },
  {
    id: "cool-refresh",
    name: "Cool Refresh",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Signature Drinks"
  },
  {
    id: "oberly",
    name: "Oberly",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Signature Drinks"
  },
  {
    id: "tropical-aromatic",
    name: "Tropical Aromatic",
    price: 28000,
    priceLabel: "28K",
    category: "nonkopi",
    group: "Signature Drinks"
  },
  {
    id: "nutella-cookie",
    name: "Nutella Cookie",
    price: 29000,
    priceLabel: "29K",
    category: "nonkopi",
    group: "Signature Drinks"
  },

  /* ---------- Teh: Artisan Tea ---------- */
  {
    id: "milk-tea-series",
    name: "Milk Tea Series",
    price: 25000,
    priceLabel: "25K",
    category: "teh",
    group: "Artisan Tea",
    badge: "Artisan Tea",
    image: "./assets/images/menu/milk-tea-series.webp",
    alt: "Dua gelas milk tea artisan Torte berlatar teal",
    description: "Enam teh artisan: Osmanthus, Green Jasmine, Roasted Oolong, Peach Oolong, Da Hong Pao, Earl Grey."
  },
  {
    id: "milk-tea-cloud",
    name: "Milk Tea Cloud",
    price: 23000,
    priceLabel: "23K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/milk-tea-cloud.webp",
    alt: "Milk Tea Cloud Torte dengan foam dan crumble di atasnya"
  },
  {
    id: "fresh-tea-series",
    name: "Fresh Tea Series",
    price: 18000,
    priceLabel: "18K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/fresh-tea-series.webp",
    alt: "Dua gelas fresh tea artisan Torte berlatar krem"
  },
  {
    id: "fresh-tea-cloud",
    name: "Fresh Tea Cloud",
    price: 18000,
    priceLabel: "18K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/fresh-tea-cloud.webp",
    alt: "Fresh Tea Cloud Torte dengan foam putih di atas teh amber"
  },

  /* ---------- Teh: Tea ---------- */
  {
    id: "black-tea",
    name: "Black Tea",
    price: 18000,
    priceLabel: "18K",
    category: "teh",
    group: "Tea"
  },
  {
    id: "lemon-tea",
    name: "Lemon Tea",
    price: 20000,
    priceLabel: "20K",
    category: "teh",
    group: "Tea"
  },
  {
    id: "lychee-tea",
    name: "Lychee Tea",
    price: 26000,
    priceLabel: "26K",
    category: "teh",
    group: "Tea"
  },
  {
    id: "mineral-water",
    name: "Mineral Water",
    price: 10000,
    priceLabel: "10K",
    category: "teh",
    group: "Tea"
  },

  /* ---------- Camilan & Add On ---------- */
  {
    id: "puding-karamel-purel",
    name: "Puding Karamel Purel",
    price: 15000,
    priceLabel: "15K",
    category: "camilan",
    group: "Camilan",
    badge: "Camilan",
    description: "Lembut, manis karamel. Penutup kecil yang membahagiakan."
  },
  {
    id: "croissant-cheese",
    name: "Croissant Cheese",
    price: 24000,
    priceLabel: "24K",
    category: "camilan",
    group: "Camilan",
    badge: "Pastry",
    image: "./assets/images/menu/croissant-cheese.webp",
    alt: "Pastry keemasan Torte di piring kayu di atas meja kafe",
    description: "Renyah, gurih, hangat. Pasangan wajib kopi sore."
  },
  {
    id: "add-on-espresso",
    name: "Add On Espresso",
    price: 6000,
    priceLabel: "6K",
    category: "camilan",
    group: "Add On"
  },
  {
    id: "add-on-freshmilk",
    name: "Add On Freshmilk",
    price: 8000,
    priceLabel: "8K",
    category: "camilan",
    group: "Add On"
  },
  {
    id: "add-on-oatmilk",
    name: "Add On Oatmilk",
    price: 12000,
    priceLabel: "12K",
    category: "camilan",
    group: "Add On"
  },
  {
    id: "add-on-syrup",
    name: "Add On Syrup",
    price: 5000,
    priceLabel: "5K",
    category: "camilan",
    group: "Add On"
  }
];
