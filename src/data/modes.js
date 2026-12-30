/**
 * Mode ritme singgah interaktif pada Beranda.
 * Terhubung langsung dengan pencarian menu melalui drinkQuery.
 */

export const MODES = {
  fokus: {
    id: "fokus",
    title: "Mode Fokus",
    shortDesc: "Deadline dekat, butuh tenang dan tuntas.",
    desc: "Kepala penuh, deadline dekat. Duduk di area indoor yang tenang, colok laptop, dan biarkan ritme pelan Torte menjaga fokusmu tetap stabil sampai tuntas.",
    drinkName: "Torte Latte",
    drinkPrice: "27K",
    drinkQuery: "Torte Latte",
    drinkImage: "./assets/images/menu/torte-latte.webp",
    drinkAlt: "Dua gelas es kopi Torte Latte di meja kayu",
    spot: "Indoor, dekat colokan",
    mantra: "Satu tugas, satu teguk, satu langkah.",
    accent: "#16A3BD",
    icon: "target"
  },
  santai: {
    id: "santai",
    title: "Mode Santai",
    shortDesc: "Rehat sejenak, ngobrol, dan bernapas.",
    desc: "Tidak semua jeda harus produktif. Ambil tempat yang terang, pesan yang segar, dan nikmati waktu ngobrol atau melamun tanpa merasa bersalah.",
    drinkName: "Rich Matcha Float",
    drinkPrice: "28K",
    drinkQuery: "Rich Matcha Float",
    drinkImage: "./assets/images/menu/rich-matcha-float.webp",
    drinkAlt: "Segelas es matcha hijau Rich Matcha Float",
    spot: "Area outdoor yang terang",
    mantra: "Bernapas dulu, dunia bisa menunggu sebentar.",
    accent: "#BE2E68",
    icon: "waves"
  },
  lembur: {
    id: "lembur",
    title: "Mode Lembur",
    shortDesc: "Malam panjang, butuh teman yang tetap buka.",
    desc: "Malam makin larut, tapi kamu tidak jalan sendiri. Torte tetap buka 24 jam dengan Wi-Fi dan colokan siap, menemani sampai pekerjaanmu benar-benar selesai.",
    drinkName: "Creamy Butterscotch",
    drinkPrice: "29K",
    drinkQuery: "Creamy Butterscotch",
    drinkImage: "./assets/images/menu/creamy-butterscotch.webp",
    drinkAlt: "Segelas es kopi Creamy Butterscotch Torte",
    spot: "Cabang 24 jam terdekat",
    mantra: "Malam panjang, langkahmu tetap ditemani.",
    accent: "#D95D39",
    icon: "moon"
  }
};

export const MODE_ORDER = ["fokus", "santai", "lembur"];
