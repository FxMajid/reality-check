const files = [
  "1j8b1w8",
  "ade1sd4",
  "n6oy6ny",
  "eeih00g",
  "313rjn5",
  "24fwoy0",
  "eh8i5ax",
  "htqewiu",
  "vnt9oa5",
  "6ywopuf",
  "bfj7ref",
  "saa3xi5",
  "im8fvif",
  "8d3l5ap",
  "tcyr9zd",
  "tc39han",
  "l95xyh4",
  "13nj1hz",
  "yxy6e99",
  "heb8ruw",
  "fma4wkk",
  "tx8qs9v",
  "fc40xfr",
];
const filenames = [
  "Red_Apple.jpg",
  "Gull_portrait_ca_usa.jpg",
  "Fronalpstock_big.jpg",
  "European_Common_Frog_Rana_temporaria.jpg",
  "Emperor_Penguin_Manchot_empereur.jpg",
  "Golden_Gate_Bridge_as_seen_from_Battery_East.jpg",
  "The_Earth_seen_from_Apollo_17.jpg",
  "Moraine_Lake_17092005.jpg",
  "Kiwifruit.jpg",
  "Cheetah4.jpg",
];
const credits = [
  ["Abhijit Tembhekar", "by/2.0"],
  ["Dschwen", "by-sa/3.0"],
  ["Hannes Röst", "by-sa/3.0"],
  ["Richard Bartz", "by-sa/2.5"],
  ["Samuel Blanc", "by-sa/3.0"],
  ["Frank Schulenburg", "by-sa/4.0"],
  ["NASA, Apollo 17", ""],
  ["Gorgo", ""],
  ["Krish Dulal", "by-sa/3.0"],
  ["schani", "by-sa/2.0"],
];
const clues: [string, string, number, number][] = [
  [
    "Pantulan lampu studio",
    "Bercak putih di kulit apel bisa terlihat terlalu sempurna. Fotografer menjelaskan bahwa ia memantulkan lampu kilat dengan kertas putih. Perhatikan juga bayangan di bawah apel.",
    48,
    31,
  ],
  [
    "Bulu di sekitar mata",
    "Bulu halus di sekitar mata berubah arah mengikuti bentuk kepala. Langit yang nyaris polos tak otomatis berarti AI. Foto camar ini punya catatan fotografer yang bisa diperiksa.",
    63,
    25,
  ],
  [
    "Tekstur lereng",
    "Lihat perubahan tekstur dari bebatuan ke pepohonan. Gunung di belakang tampak lebih pucat karena jarak. Pemandangan Fronalpstock di Swiss ini terdokumentasi oleh fotografernya.",
    55,
    42,
  ],
  [
    "Jari yang tersamar",
    "Warna kaki mirip batu sehingga jari katak sulit dibedakan. Jika diperbesar, garis kaki depan masih bisa diikuti sampai ke batu. Bagian yang tersamar belum tentu salah bentuk.",
    49,
    64,
  ],
  [
    "Bayangan di salju",
    "Lihat kaki yang sebagian tertutup salju dan bayangan di bawahnya. Foto penguin kaisar ini diambil Samuel Blanc di Antarktika pada tahun 2005.",
    53,
    87,
  ],
  [
    "Kabel yang berulang",
    "Kabel vertikal tampak seperti pola buatan. Ikuti kabel dari lengkungan utama ke dek. Pengulangan yang teratur memang bagian dari konstruksi Golden Gate.",
    36,
    36,
  ],
  [
    "Bumi tanpa bintang",
    "Langit hitam tanpa bintang bisa tampak janggal. Kamera yang diatur untuk Bumi yang terang dapat melewatkan cahaya bintang yang redup. Ini foto misi Apollo 17.",
    84,
    19,
  ],
  [
    "Cocokkan garis tepi danau",
    "Cari batas pepohonan dan pantulannya di air. Riak bisa mengaburkan bentuk pantulan. Foto Danau Moraine ini tercatat atas nama Gorgo di Wikimedia Commons.",
    57,
    68,
  ],
  [
    "Ikuti tangkai buah",
    "Dua kiwi ini bertumpuk di depan kamera. Perhatikan setiap tangkai yang menghubungkan buah ke cabang. Foto kebun di Nepal ini diambil Krish Dulal.",
    53,
    41,
  ],
  [
    "Pola bintik yang berbeda",
    "Perhatikan bintik pada leher citah. Ukuran dan jaraknya berubah mengikuti lekuk tubuh. Latar yang buram juga wajar ketika kamera berfokus pada subjek dekat.",
    41,
    51,
  ],
  [
    "Hitung telinganya",
    "Ada tiga telinga, termasuk satu di tengah kepala. Walaupun bulu dan cahaya jendelanya meyakinkan, bentuk tubuhnya tidak lazim. Telinga ketiga sengaja diminta saat membuat gambar ini.",
    49,
    16,
  ],
  [
    "Baca papan telepon",
    "Sekilas hurufnya terlihat rapi. Coba baca satu per satu. Papan bertuliskan “TELEPHOONO”, padahal kata yang lazim adalah “TELEPHONE”. Kesalahan ini sengaja ditanam dalam gambar.",
    49,
    15,
  ],
  [
    "Kano melayang",
    "Kano kuning berada di atas puncak pepohonan, jauh dari permukaan danau. Tidak tampak tali atau penyangga yang mengangkatnya.",
    60,
    28,
  ],
  [
    "Bandingkan kedua roda",
    "Roda belakang punya jari-jari. Pada roda depan, poros di ujung garpu tampak terpisah dari pelek. Perbedaan struktur kedua roda ini sengaja dibuat.",
    78,
    57,
  ],
  [
    "Gagang yang terlepas",
    "Ada celah tipis antara gagang bulat dan badan cangkir. Latar belakang terlihat di tengah celah itu. Gagangnya seperti menggantung di udara.",
    66,
    46,
  ],
  [
    "Dua buah jadi satu",
    "Kulitnya berpori seperti jeruk, tetapi dagingnya hijau dengan deret biji hitam seperti kiwi. Kedua bagian buah ini sengaja digabungkan.",
    34,
    44,
  ],
  [
    "Cari angka tujuh",
    "Urutkan angka setelah 6. Ada dua angka 8 dan angka 7 justru hilang. Bentuk jam secara keseluruhan tampak normal sampai kita memeriksa urutannya.",
    33,
    62,
  ],
  [
    "Terlalu rapi untuk pohon?",
    "Tajuk berbentuk kubus bisa dibuat dengan memangkas pohon asli. Bentuk yang aneh saja belum cukup. Kita tahu ini AI dari catatan pembuatannya yang meminta pohon berbentuk kubus.",
    46,
    22,
  ],
  [
    "Penguin di pantai",
    "Pohon kelapa bisa terasa janggal, tetapi ada penguin yang hidup di daerah hangat. Tidak ada bukti visual tunggal di sini. Catatan pembuatan menunjukkan penguin dan pantai diminta dalam satu gambar AI.",
    63,
    32,
  ],

  [
    "Dua lubang di sisi yang sama",
    "Perhatikan dua lubang berjajar pada satu sisi paruh dan dua ujung yang sama-sama melengkung. Bandingkan dengan bentuk paruh di foto pasangannya.",
    30,
    37,
  ],
  [
    "Puncak yang tidak cocok",
    "Gunung di atas danau berpuncak datar, tetapi pantulannya membentuk segitiga tajam. Riak dapat mengaburkan detail, namun perbedaan bentuk sebesar ini patut diperiksa.",
    58,
    80,
  ],
  [
    "Buah kecil tanpa tangkai",
    "Kiwi yang kecil menempel langsung di sisi buah besar. Buah kembar bisa tumbuh di alam, jadi ini petunjuk untuk diperiksa. Dalam gambar ini tonjolan sengaja dibuat dengan AI.",
    73,
    57,
  ],
  [
    "Pola mata dadu",
    "Lima bintik pada tubuh katak membentuk pola angka lima pada dadu. Pola ini sengaja diminta saat pembuatan gambar, meskipun kemiripan pola juga bisa muncul secara alami.",
    58,
    32,
  ],
];
export function pic(id: number, show: boolean) {
  const [title, text, x, y] = clues[id],
    [author, license] = credits[id] || ["Gambar buatan AI", ""];
  return {
    url: "/quiz/" + files[id] + ".jpg",
    ...(show
      ? {
          title,
          text,
          x,
          y,
          author,
          license,
          link:
            id < 10
              ? "https://commons.wikimedia.org/wiki/File:" + filenames[id]
              : "",
        }
      : {}),
  };
}
