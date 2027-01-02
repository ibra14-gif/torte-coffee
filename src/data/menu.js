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
    group: "Coffee",
    image: "./assets/images/menu/espresso.jpg",
    alt: "Cangkir keramik putih kecil berisi espresso pekat dengan crema keemasan di atas meja kayu oak"
  },
  {
    id: "americano-long-black",
    name: "Americano / Long Black",
    price: 20000,
    priceLabel: "20K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/americano-long-black.jpg",
    alt: "Gelas rocks pendek beralur berisi es Americano amber gelap dengan es batu besar dan crema tipis"
  },
  {
    id: "piccolo",
    name: "Piccolo",
    price: 23000,
    priceLabel: "23K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/piccolo.jpg",
    alt: "Gelas kaca gibraltar kecil berisi Piccolo latte panas dengan latte art tulip lembut"
  },
  {
    id: "magic",
    name: "Magic",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/magic.jpg",
    alt: "Cangkir tulip keramik putih berisi kopi Magic hangat dengan micro-foam mengilap dan latte art rosetta"
  },
  {
    id: "flat-white",
    name: "Flat White",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/flat-white.jpg",
    alt: "Cangkir keramik putih matte berisi Flat White dengan micro-foam halus dan latte art hati"
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/cappuccino.jpg",
    alt: "Cangkir keramik hangat berisi Cappuccino dengan foam lembut, latte art rosetta, dan taburan tipis kakao"
  },
  {
    id: "latte",
    name: "Latte",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/latte.jpg",
    alt: "Gelas kaca tinggi berisi es Caffe Latte dengan susu dingin berlapis espresso keemasan"
  },
  {
    id: "classic-affogato",
    name: "Classic Affogato",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/classic-affogato.jpg",
    alt: "Mangkuk kaca bening berisi scoop gelato vanila disiram shot espresso hangat dengan crema keemasan"
  },
  {
    id: "split-shot",
    name: "Split Shot",
    price: 28000,
    priceLabel: "28K",
    category: "kopi",
    group: "Coffee",
    image: "./assets/images/menu/split-shot.jpg",
    alt: "Set cicip kopi Split Shot berisi satu demitasse espresso dan satu piccolo latte di atas nampan kayu"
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
    image: "./assets/images/menu/torte-latte.jpg",
    alt: "Segelas es kopi susu Torte Latte berlapis espresso dan susu di meja kayu oak terang",
    description: "Signature Torte. Creamy, seimbang, setia sampai halaman terakhir."
  },
  {
    id: "java-nira",
    name: "Java Nira",
    price: 27000,
    priceLabel: "27K",
    category: "kopi",
    group: "Signature Coffee",
    image: "./assets/images/menu/java-nira.jpg",
    alt: "Segelas es kopi susu gula aren Java Nira berlapis sirup nira amber, susu dingin, dan espresso"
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
    image: "./assets/images/menu/creamy-butterscotch.jpg",
    alt: "Segelas es kopi Creamy Butterscotch dengan lelehan karamel keemasan di meja kayu kafe",
    description: "Manis gurih karamel. Sekali coba, susah pindah."
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel",
    price: 29000,
    priceLabel: "29K",
    category: "kopi",
    group: "Signature Coffee",
    image: "./assets/images/menu/salted-caramel.jpg",
    alt: "Segelas es kopi Salted Caramel dengan lelehan karamel keemasan, foam lembut, dan sea salt"
  },
  {
    id: "pistachio-latte",
    name: "Pistachio Latte",
    price: 29000,
    priceLabel: "29K",
    category: "kopi",
    group: "Signature Coffee",
    image: "./assets/images/menu/pistachio-latte.jpg",
    alt: "Segelas es Pistachio Latte berlapis susu hijau pistachio, espresso, foam, dan taburan kacang pistachio"
  },

  /* ---------- Non-kopi: Milk Base ---------- */
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: 27000,
    priceLabel: "27K",
    category: "nonkopi",
    group: "Milk Base",
    image: "./assets/images/menu/matcha-latte.jpg",
    alt: "Segelas es Matcha Latte hijau zamrud berlapis susu dingin di atas meja kayu kafe"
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
    image: "./assets/images/menu/rich-matcha-float.jpg",
    alt: "Segelas es matcha hijau pekat dengan scoop es krim vanila dan taburan bubuk matcha",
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
    image: "./assets/images/menu/strawberry-cheesecake.jpg",
    alt: "Milkshake stroberi pink pastel dengan whipped cream, remah biskuit keemasan, dan stroberi segar",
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
    image: "./assets/images/menu/lychee-rose-americano.jpg",
    alt: "Minuman berlapis espresso dengan leci mawar berkilau, buah leci kupas, kelopak mawar, dan mint",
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
    image: "./assets/images/menu/milk-tea-series.jpg",
    alt: "Segelas es artisan milk tea warna karamel krem dengan es batu kristal di meja kayu kafe",
    description: "Enam teh artisan: Osmanthus, Green Jasmine, Roasted Oolong, Peach Oolong, Da Hong Pao, Earl Grey."
  },
  {
    id: "milk-tea-cloud",
    name: "Milk Tea Cloud",
    price: 23000,
    priceLabel: "23K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/milk-tea-cloud.jpg",
    alt: "Segelas es Milk Tea Cloud dengan lapisan foam cream cheese putih dan crumble karamel"
  },
  {
    id: "fresh-tea-series",
    name: "Fresh Tea Series",
    price: 18000,
    priceLabel: "18K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/fresh-tea-series.jpg",
    alt: "Segelas es teh artisan amber keemasan dengan potongan persik dan daun teh segar"
  },
  {
    id: "fresh-tea-cloud",
    name: "Fresh Tea Cloud",
    price: 18000,
    priceLabel: "18K",
    category: "teh",
    group: "Artisan Tea",
    image: "./assets/images/menu/fresh-tea-cloud.jpg",
    alt: "Segelas es teh artisan amber dengan lapisan foam putih tebal lembut di atasnya"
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
    image: "./assets/images/menu/puding-karamel-purel.jpg",
    alt: "Puding karamel custard halus berkilau saus amber di atas piring keramik krem minimalis",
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
    image: "./assets/images/menu/croissant-cheese.jpg",
    alt: "Deretan croissant keemasan hangat di etalase kayu kafe yang cerah",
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
