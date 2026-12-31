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

type Card = {
  file: string;
  title: string;
  text: string;
  x: number;
  y: number;
  author?: string;
  license?: string;
  link?: string;
};

// The original 23 IDs are already stored in live rooms. Append new IDs only.
export const cards: Card[] = files.map((file, id) => {
  const [title, text, x, y] = clues[id];
  const source = credits[id];
  return {
    file,
    title,
    text,
    x,
    y,
    ...(source
      ? {
          author: source[0],
          license: source[1],
          link: "https://commons.wikimedia.org/wiki/File:" + filenames[id],
        }
      : {}),
  };
});
cards.push(
  // 23
  {
    file: "2ad272912",
    title: "Stupa di balik kabut",
    text: "Stupa terdekat tampak gelap. Bandingkan dengan stupa di belakangnya yang memudar bersama kabut. Foto Borobudur ini tercatat sejak 2015.",
    x: 83,
    y: 80,
    author: "CEphoto, Uwe Aranas",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Borobudur-Temple-Park_Indonesia_Stupas-of-Borobudur-06.jpg",
  },
  // 24
  {
    file: "5b1036060",
    title: "Tusuk sate yang bertumpuk",
    text: "Ikuti tusuk dari ujung piring sampai ke daging. Beberapa batang saling menutup, tetapi arahnya masih bisa ditelusuri di bawah bumbu.",
    x: 33,
    y: 64,
    author: "Gunawan Kartapranata",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Sate_Ponorogo.jpg",
  },
  // 25
  {
    file: "680445be2",
    title: "Puncak yang mirip",
    text: "Ketiga menara Prambanan memiliki bentuk serupa. Perhatikan perbedaan tinggi dan letak reliefnya. Pengulangan bentuk bisa berasal dari rancangan bangunannya.",
    x: 46,
    y: 33,
    author: "CEphoto, Uwe Aranas",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg",
  },
  // 26
  {
    file: "e8c654488",
    title: "Lengkungan becak",
    text: "Sepatbor becak di Solo ini tampak seperti satu bentuk berlapis. Ikuti garis tiap warna ke rangka dan rodanya masing-masing.",
    x: 69,
    y: 57,
    author: "Paco Pater",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Warna-warni_Becak_di_Kota_Solo.jpg",
  },
  // 27
  {
    file: "b9de165e1",
    title: "Gapura yang terbelah",
    text: "Kedua sisi gerbang berakhir dengan tepi tegak. Celah di tengah memang bagian dari bentuk candi bentar, bukan bagian gambar yang hilang.",
    x: 52,
    y: 42,
    author: "yeowatzup",
    license: "by/2.0",
    link: "https://commons.wikimedia.org/wiki/File:Pura_Lempuyang_Luhur%2C_Gunung_Lempuyang%2C_Bali_(492079834).jpg",
  },
  // 28
  {
    file: "28452af32",
    title: "Penyangga perahu",
    text: "Batang melengkung menghubungkan badan jukung dengan pelampung samping. Lihat bagaimana batang itu melintas di depan bagian perahu lainnya.",
    x: 30,
    y: 59,
    author: "Markkeatinge",
    license: "",
    link: "https://commons.wikimedia.org/wiki/File:Balinese_jukung.jpg",
  },
  // 29
  {
    file: "216745553",
    title: "Lidah komodo",
    text: "Garis tipis yang menjulur dari mulut terlihat seperti ranting. Telusuri pangkalnya sebelum menilai bentuknya. Sumber foto mencatat pemotretan pada 2023.",
    x: 57,
    y: 62,
    author: "James Jolokia (james1203)",
    license: "by/4.0",
    link: "https://commons.wikimedia.org/wiki/File:202306_Varanus_komodoensis.jpg",
  },
  // 30
  {
    file: "686148edf",
    title: "Asap dari kawah",
    text: "Gumpalan terang di kiri bisa disangka awan yang salah tempat. Lihat ujung bawahnya yang menyempit ke arah kawah. Foto ini tercatat pada 2006.",
    x: 26,
    y: 56,
    author: "Riza Nugraha",
    license: "by/2.0",
    link: "https://commons.wikimedia.org/wiki/File:Bromo-Semeru-Batok-Widodaren.jpg",
  },
  // 31
  {
    file: "52e126aa0",
    title: "Rambutan di pasar",
    text: "Dua buah yang menempel bisa tampak menyatu. Perbesar bagian tengah untuk membedakan arah rambut dan bayangan di antara buah.",
    x: 59,
    y: 43,
    author: "Midori",
    license: "by/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Rambutan_Binjai_Pasar_Baru_Jakarta.JPG",
  },
  // 32
  {
    file: "49b13a6d8",
    title: "Kelopak berlapis",
    text: "Kelopak teratai tampak hampir simetris. Perhatikan tepi merah muda dan bayangan antarkelopak yang sedikit berbeda pada setiap lapisan.",
    x: 50,
    y: 43,
    author: "T.Voekler",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Sacred_lotus_Nelumbo_nucifera.jpg",
  },
  // 33
  {
    file: "7385bf7f1",
    title: "Garis sawah Jatiluwih",
    text: "Pematang bertingkat membelok mengikuti kontur bukit. Lebar petak dan jarak antarbelokan berubah meski sekilas polanya berulang.",
    x: 69,
    y: 67,
    author: "Imacim",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Jatiluwih_rice_terraces.jpg",
  },
  // 34
  {
    file: "9c3f56703",
    title: "Pantulan di kuah",
    text: "Pantulan terang memotong bentuk bakso di dekat sendok. Bandingkan permukaan kuah yang mengilap dengan tekstur bakso di atasnya.",
    x: 38,
    y: 65,
    author: "christian r",
    license: "by-sa/2.0",
    link: "https://commons.wikimedia.org/wiki/File:Bakso_mi_bihun.jpg",
  },
  // 35
  {
    file: "d8efbfcc6",
    title: "Roda yang tidak biasa",
    text: "Deretan roda ini benar-benar terekam dalam foto modifikasi Vespa. Periksa rangka yang menghubungkan roda sebelum menganggap jumlahnya sebagai kesalahan AI.",
    x: 31,
    y: 72,
    author: "Zooarman",
    license: "",
    link: "https://commons.wikimedia.org/wiki/File:Indonesian_Vespa_Extreme.jpg",
  },
  // 36
  {
    file: "f1d031efa",
    title: "Belang dan kumis",
    text: "Bandingkan pola di kedua pipi kucing. Garis belang mengikuti lekuk wajah, sedangkan kumis yang tipis lebih sulit dilihat di depan latar terang.",
    x: 43,
    y: 34,
    author: "Alvesgaspar",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Cat_November_2010-1a.jpg",
  },
  // 37
  {
    file: "fe7724a14",
    title: "Tekstur nasi goreng",
    text: "Butiran nasi di depan terlihat lebih jelas daripada yang di belakang. Perbedaan fokus dalam satu piring wajar pada pemotretan jarak dekat.",
    x: 41,
    y: 54,
    author: "shankar s.",
    license: "by/2.0",
    link: "https://commons.wikimedia.org/wiki/File:Nasi_Goreng_Kampung_(11967588375).jpg",
  },
  // 38
  {
    file: "f06bba194",
    title: "Wajan raksasa",
    text: "Ukuran wajan tampak berlebihan. Gunakan tangan juru masak dan alat pengaduk sebagai pembanding. Foto ini mendokumentasikan penjual nasi goreng di Kebon Sirih.",
    x: 54,
    y: 60,
    author: "Gunawan Kartapranata",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Nasi_Goreng_Kambing_Kebon_Sirih_Jakarta_1.jpg",
  },
  // 39
  {
    file: "cc688789e",
    title: "Pisang berwarna merah",
    text: "Periksa ujung buah dan bentuk tandannya. Dalam foto beberapa varietas ini, pisang berkulit kemerahan masih mempunyai bentuk khas pisang.",
    x: 35,
    y: 47,
    author: "TimothyPilgrim",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Bananavarieties.jpg",
  },
  // 40
  {
    file: "c9add4dd6",
    title: "Monas di kejauhan",
    text: "Lihat tugu di kanan, lalu bandingkan ketajamannya dengan pepohonan di depan. Warna yang memucat bisa muncul karena jarak dan kabut kota.",
    x: 86,
    y: 52,
    author: "Gunawan Kartapranata",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Jakarta-Panorama.jpg",
  },
  // 41
  {
    file: "ea7769815",
    title: "Wajah di balik daun",
    text: "Ranting dan daun menutupi sebagian tubuh orangutan. Ikuti batas bulu di sekitar daun sebelum menyimpulkan ada bagian tubuh yang hilang.",
    x: 47,
    y: 43,
    author: "Nanosanchez",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Tanjung_Puting30477.jpg",
  },
  // 42
  {
    file: "c66ca9ae1",
    title: "Dua gading bertumpuk",
    text: "Dari sudut samping, dua gading terlihat hampir berhimpit. Ikuti pangkal dan arah lengkungnya. Foto gajah sumatra ini tercatat pada 2019.",
    x: 24,
    y: 58,
    author: "Léodras",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Elephant_Sumatra_ProfilG.jpg",
  },
  // 43
  {
    file: "242b77519",
    title: "Jari tokek",
    text: "Ujung jari melebar di atas permukaan kayu. Bandingkan kaki depan dan belakang. Bentuk itu berulang pada beberapa jari dalam foto yang sama.",
    x: 39,
    y: 50,
    author: "Gerard Chartier",
    license: "by/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Gekko_gecko_192144834.jpg",
  },
  // 44
  {
    file: "a8ae1b97e",
    title: "Atap rumah gadang",
    text: "Garis atap melengkung curam di kedua ujung. Bentuk yang dramatis ini terlihat juga pada bagian atap lain di bangunan yang sama.",
    x: 49,
    y: 37,
    author: "MichaelJLowe",
    license: "by-sa/2.5",
    link: "https://commons.wikimedia.org/wiki/File:Rumah_Gadang.jpg",
  },
  // 45
  {
    file: "c949cc016",
    title: "Deret jendela KRL",
    text: "Jendela terlihat makin rapat ke arah belakang mengikuti lengkungan kereta. Bandingkan arahnya dengan rel di bawah gerbong.",
    x: 71,
    y: 47,
    author: "Takeshi Aida",
    license: "by-sa/2.0",
    link: "https://commons.wikimedia.org/wiki/File:JR_205-74_12sf_%40_Gondangdia_(20230713)_(53329200846).jpg",
  },
  // 46
  {
    file: "cac09fe33",
    title: "Sayur di bawah saus",
    text: "Bumbu kacang menyamarkan tepi bahan yang bertumpuk. Cari potongan sayuran yang masih terlihat di kedua sisi bumbu.",
    x: 58,
    y: 49,
    author: "Piknikdong",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Gado_gado_jakarta.jpg",
  },
  // 47
  {
    file: "f0b615a58",
    title: "Dua pola batik",
    text: "Perhatikan batas antara kain yang dilipat dan panel motif di kanan. Batas lurus itu berasal dari penataan kain batik di Cirebon.",
    x: 52,
    y: 52,
    author: "Fpangestuphotographer",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Batik_Trusmi_Cirebon_(23).jpg",
  },
  // 48
  {
    file: "91d14f9c4",
    title: "Tiga wajah berdekatan",
    text: "Anak monyet mengintip di antara dua tubuh yang saling menutupi. Pisahkan tiap wajah dahulu sebelum menghitung tangan dan kakinya.",
    x: 47,
    y: 63,
    author: "Deerpeter",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Ubud_Monkey_Family.jpg",
  },
  // 49
  {
    file: "d63ac9049",
    title: "Perahu berdesakan",
    text: "Tiang dan bendera saling melintas di pelabuhan. Mulailah dari satu lambung di depan, lalu ikuti tiangnya agar tidak tertukar dengan perahu di belakang.",
    x: 47,
    y: 60,
    author: "Dey.sandip",
    license: "by/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Parked_boats_at_Anjarle_Creek.jpg",
  },
  // 50
  {
    file: "bf36114a9",
    title: "Kaki mercusuar",
    text: "Bagian putih menara berakhir pada daratan yang sempit. Ikuti batas air dan bebatuan di bawahnya untuk menemukan tempat menara berpijak.",
    x: 84,
    y: 64,
    author: "Andrew Bossi",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:NJ_LBI_Lighthouse_04.JPG",
  },
  // 51
  {
    file: "79dc6a92f",
    title: "Sendi lengan alat berat",
    text: "Lengan hitam tampak seperti garis patah. Perbesar bagian tekukan untuk melihat sambungan mekanis yang menghubungkan kedua ruas.",
    x: 38,
    y: 33,
    author: "kallerna",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Excavator_Postiguet_Beach_2.jpg",
  },
  // 52
  {
    file: "f5bf28d65",
    title: "Titik tumpu neraca",
    text: "Kedua sisi tampak sangat simetris. Perhatikan pengait pada ujung palang dan susuri kawat tipis ke masing-masing wadah.",
    x: 49,
    y: 33,
    author: "Poussin jean",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Balance_%C3%A0_tabac_1850.JPG",
  },
  // 53
  {
    file: "9240821bb",
    title: "Senar di atas lubang gitar",
    text: "Garis senar nyaris menghilang di depan lubang yang gelap. Bandingkan posisinya dengan bagian senar di atas kayu yang terang.",
    x: 50,
    y: 70,
    author: "David Chavanel",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Classical_Guitar.jpg",
  },
  // 54
  {
    file: "dda5b3f32",
    title: "Tali sandal",
    text: "Dua kaki terlihat berdekatan dari sudut miring. Telusuri tali yang melintas di punggung masing-masing kaki sampai ke tepi alasnya.",
    x: 52,
    y: 62,
    author: "MICHAEL POPP",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Flip_flops.jpg",
  },
  // 55
  {
    file: "6dd7da20d",
    title: "Topi di bawah cahaya terik",
    text: "Bagian atas topi hampir putih karena sangat terang. Bayangan di bawah pinggirannya justru membuat wajah sulit terlihat.",
    x: 61,
    y: 18,
    author: "ESCapade",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Paddy_Field_Farmer_A.JPG",
  },
  // 56
  {
    file: "65c7e8b4a",
    title: "Badak Way Kambas",
    text: "Daun melintang di depan moncong sehingga bentuknya tersamar. Sumber foto mencatat badak sumatra di Way Kambas pada 2008.",
    x: 51,
    y: 65,
    author: "Willem v Strien",
    license: "by/2.0",
    link: "https://commons.wikimedia.org/wiki/File:Sumatran_Rhinoceros_Way_Kambas_2008.jpg",
  },
  // 57
  {
    file: "ff17488b2",
    title: "Asap Anak Krakatau",
    text: "Ikuti batas lereng gelap dan asap yang menyatu dengan awan. Perbedaan warna di atas puncak tidak otomatis menandakan tempelan.",
    x: 49,
    y: 46,
    author: "Uprising",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Uprising-mt_anak_krakatau.jpg",
  },
  // 58
  {
    file: "30b485e89",
    title: "Dua warna kopi",
    text: "Garis batas antara dua kelompok kopi terlihat sangat lurus. Bandingkan variasi warna, ukuran, dan bentuk butir di kedua sisi.",
    x: 50,
    y: 43,
    author: "DXLINH",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Coffee_beans_robusta.jpg",
  },
  // 59
  {
    file: "97015457b",
    title: "Hiasan Tari Melinting",
    text: "Rumbai emas menutupi sebagian wajah penari. Lihat perbedaan ketajaman antara hiasan di depan dan penari lain di belakang.",
    x: 65,
    y: 32,
    author: "Madereza",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Tari_Melinting_4.jpg",
  },
  // 60
  {
    file: "8b356fd4e",
    title: "Duri dan daging buah",
    text: "Duri durian membentuk pola rapat. Perhatikan ukuran duri yang berubah mengikuti kelengkungan kulit dan batas kulit yang terbelah.",
    x: 47,
    y: 56,
    author: "مانفی",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Durian_in_black.jpg",
  },
  // 61
  {
    file: "80a32cb1f",
    title: "Biru di sekitar mata",
    text: "Warna biru terang membentuk batas tegas dengan bulu putih jalak Bali. Warna yang mencolok bisa muncul pada satwa asli.",
    x: 32,
    y: 30,
    author: "JJ Harrison",
    license: "by-sa/3.0",
    link: "https://commons.wikimedia.org/wiki/File:Bali_Myna_0A2A9443.jpg",
  },
  // 62
  {
    file: "52f6dc9e0",
    title: "Penyelam di balik karang",
    text: "Sosok di belakang terlihat kebiruan dan kurang kontras. Bandingkan dengan karang di depan kamera pada foto bawah air Raja Ampat ini.",
    x: 78,
    y: 21,
    author: "Rizalubun",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Pulau_Piaynemo%2C_Raja_Ampat.jpg",
  },
  // 63
  {
    file: "8272f7a46",
    title: "Batas air Danau Toba",
    text: "Tepi danau di kejauhan membentuk lapisan tipis dengan lereng di belakangnya. Bandingkan warna tiap lapisan hingga ke bukit terdekat.",
    x: 55,
    y: 52,
    author: "Bisajunisa",
    license: "by-sa/4.0",
    link: "https://commons.wikimedia.org/wiki/File:Lake_Toba_and_the_surrounding_hills.jpg",
  },
  // 64
  {
    file: "6b79a9c16",
    title: "Lubang pada stupa",
    text: "Lihat perubahan susunan lubang belah ketupat dari tengah ke tepi. Bentuk batu dan kabut pagi terlihat meyakinkan. Gambar ini dibuat dari deskripsi stupa saat matahari terbit.",
    x: 35,
    y: 58,
  },
  // 65
  {
    file: "dab453395",
    title: "Ujung tusuk sate",
    text: "Ikuti satu tusuk dari ujung atas sampai ke daging. Tumpang tindih membuat jumlahnya sulit dipastikan. Asap dan kilap bumbu juga bisa dihasilkan AI.",
    x: 70,
    y: 38,
  },
  // 66
  {
    file: "d1fb66af8",
    title: "Relief candi",
    text: "Menara mengingatkan kita pada Prambanan. Bandingkan lekukan kecil di tiap tingkat dengan foto rujukan. Kemiripan siluet belum menunjukkan lokasi pemotretan.",
    x: 48,
    y: 42,
  },
  // 67
  {
    file: "e1cea7dd2",
    title: "Roda dan jeruji becak",
    text: "Periksa letak poros dan jalur jeruji di bawah kursi. Becak ini dibuat dari deskripsi suasana jalan di Solo, termasuk bayangan daun di tembok.",
    x: 40,
    y: 79,
  },
  // 68
  {
    file: "62a4db373",
    title: "Dua sisi gerbang",
    text: "Bandingkan ujung ukiran kiri dan kanan. AI diberi deskripsi gapura Bali dan menghasilkan dua sisi yang hampir serupa. Simetri juga bisa ada di gerbang asli.",
    x: 48,
    y: 31,
  },
  // 69
  {
    file: "a195113a1",
    title: "Sambungan cadik",
    text: "Telusuri batang putih dari sisi perahu ke pelampung. Beberapa bagian saling bertumpuk. Air yang bening dan bayangan perahu juga bisa disimulasikan.",
    x: 74,
    y: 62,
  },
  // 70
  {
    file: "7fea6e46f",
    title: "Sisik di sekitar mata",
    text: "Lihat sisik kecil yang mengikuti garis kelopak. Detail sehalus itu bisa dibuat AI. Dalam kuis ini asalnya diketahui dari proses pembuatan gambar komodo.",
    x: 64,
    y: 28,
  },
  // 71
  {
    file: "dc39785be",
    title: "Lapisan pegunungan",
    text: "Bandingkan arah cahaya pada alur lereng depan dan gunung belakang. AI meniru pemandangan Bromo, termasuk awan di lembah dan asap di kawah.",
    x: 56,
    y: 46,
  },
  // 72
  {
    file: "494beaa25",
    title: "Tenda di lorong pasar",
    text: "Ikuti tali dan tepi terpal sampai ke tempat gantungnya. Lorong pasar ini dibuat dari deskripsi, termasuk buah, pembeli, dan cahaya di sela tenda.",
    x: 68,
    y: 36,
  },
  // 73
  {
    file: "45821f127",
    title: "Semangka di tangkai rambutan",
    text: "Perhatikan irisan semangka yang menggantung di tengah rambutan. Perpaduan ini sengaja diminta saat membuat gambar. Foto benda yang ditata juga bisa terlihat ganjil.",
    x: 75,
    y: 51,
  },
  // 74
  {
    file: "49bb09342",
    title: "Daun bersudut siku-siku",
    text: "Bandingkan beberapa daun di permukaan kolam. Semuanya menyerupai ubin dengan sudut tajam. Bentuk persegi itu sengaja diminta saat membuat gambar.",
    x: 27,
    y: 77,
  },
  // 75
  {
    file: "cb3ded3ee",
    title: "Teras sawah dan bayangannya",
    text: "Perhatikan garis pematang yang berganti terang dan gelap. AI dapat meniru efek cahaya miring pada sawah bertingkat, bahkan hingga ke gubuk kecil di kejauhan.",
    x: 66,
    y: 53,
  },
  // 76
  {
    file: "f44f0a5e2",
    title: "Ejaan di gerobak",
    text: "Baca papan merah perlahan. Kata bakso ditulis “BAKSSSOO”. Huruf berulang ini sengaja diminta. Papan dagangan asli juga bisa memakai ejaan kreatif.",
    x: 56,
    y: 19,
  },
  // 77
  {
    file: "1026bb3ab",
    title: "Spion di tengah",
    text: "Ada spion ketiga di atas lampu utama. Perhatikan pangkal penyangganya. Modifikasi motor juga mungkin, tetapi spion tambahan ini berasal dari instruksi pembuatan gambar.",
    x: 51,
    y: 13,
  },
  // 78
  {
    file: "e53d05dd2",
    title: "Ekor bercabang",
    text: "Ikuti dua ekor bergaris dari ujung sampai ke tubuh. Keduanya tampak berasal dari satu kucing. Ekor kedua sengaja ditambahkan lewat instruksi AI.",
    x: 70,
    y: 49,
  },
  // 79
  {
    file: "b7a63d255",
    title: "Tiga kuning telur",
    text: "Ada tiga bulatan kuning di tengah putih telur. Beberapa telur bisa digoreng bersama, jadi jumlahnya saja belum membuktikan apa pun. Susunan ini sengaja diminta pada AI.",
    x: 53,
    y: 48,
  },
  // 80
  {
    file: "00a411b5a",
    title: "Marka jalan melingkar",
    text: "Garis putih membentuk satu lingkaran penuh di tengah jalan lurus. Cek letak dan fungsi marka. Pola ini berasal dari instruksi pembuat gambar.",
    x: 54,
    y: 67,
  },
  // 81
  {
    file: "372fee177",
    title: "Cabai di sisir pisang",
    text: "Cari buah merah yang melengkung dan lancip. Tangkainya seolah menempel langsung pada sisir pisang. AI sengaja diminta mengganti satu buah dengan cabai.",
    x: 59,
    y: 57,
  },
  // 82
  {
    file: "9550fcd0c",
    title: "Api emas di puncak",
    text: "Periksa pertemuan puncak emas dan pelataran atas. Bentuk khas Monas mudah dikenali, tetapi gambar ini dibuat dari deskripsi, tanpa kamera di lokasi.",
    x: 51,
    y: 13,
  },
  // 83
  {
    file: "b720b73d4",
    title: "Tatapan orangutan",
    text: "Amati pantulan kecil pada mata dan peralihan bulu ke kulit di pipi. Detail itu tampak alami meski seluruh potret dihasilkan AI.",
    x: 51,
    y: 43,
  },
  // 84
  {
    file: "fb1d23fb0",
    title: "Lipatan belalai",
    text: "Ikuti lipatan belalai saat melengkung ke samping. Tekstur kulit dan bayangan telinga dapat dibuat sangat rinci oleh AI. Tidak ada satu cacat yang menentukan jawaban di sini.",
    x: 53,
    y: 61,
  },
  // 85
  {
    file: "a989bef56",
    title: "Bintik tokek",
    text: "Bandingkan bintik jingga di punggung dan pangkal kaki. AI bisa membuat ukuran bintik bervariasi. Pola yang tidak seragam juga belum menjamin keaslian.",
    x: 54,
    y: 43,
  },
  // 86
  {
    file: "76afb29a6",
    title: "Lapisan atap gonjong",
    text: "Ikuti tepi atap sampai ke setiap ujung runcing. Siluet rumah gadang dihasilkan dari deskripsi arsitektur, termasuk ukiran dan halaman depannya.",
    x: 63,
    y: 39,
  },
  // 87
  {
    file: "75b3e0327",
    title: "Garis merah di gerbong",
    text: "Telusuri garis merah dan deretan pintu menuju ujung kereta. Arah perspektif bisa terlihat meyakinkan pada gambar yang dibuat AI.",
    x: 47,
    y: 57,
  },
  // 88
  {
    file: "1f5eb6a20",
    title: "Bumbu kacang dan kerupuk",
    text: "Periksa batas kerupuk dengan saus di bawahnya. Tekstur renyah dan pantulan minyak dapat ditiru AI. Gambar ini dibuat dari deskripsi sepiring gado-gado.",
    x: 47,
    y: 56,
  },
  // 89
  {
    file: "77c4219ca",
    title: "Ujung canting",
    text: "Lihat tempat ujung canting menyentuh motif. Tangan, alat, dan garis cokelat dibuat sekaligus dari deskripsi proses membatik. Posisi alat yang masuk akal belum memastikan keaslian.",
    x: 62,
    y: 63,
  },
  // 90
  {
    file: "0e7b19fbb",
    title: "Bulu halus di pipi",
    text: "Amati garis bulu di depan batu yang buram. AI diminta menggambarkan monyet di tangga pura. Latar yang tidak fokus juga dapat dibuat tanpa lensa.",
    x: 56,
    y: 42,
  },
  // 91
  {
    file: "b813a792b",
    title: "Cat terkelupas pada perahu",
    text: "Cermati lapisan cat biru, kayu, dan cahaya jingga. Perahu ini dibuat dari deskripsi pesisir Lampung. Detail pelapukan bukan jaminan bahwa suatu tempat pernah dipotret.",
    x: 54,
    y: 65,
  },
  // 92
  {
    file: "1dbfa3087",
    title: "Dasar menara menggantung",
    text: "Ada celah langit di antara mercusuar dan batu. Dasar hitamnya tampak utuh tanpa penyangga. Efek melayang sengaja ditambahkan saat membuat gambar.",
    x: 48,
    y: 44,
  },
  // 93
  {
    file: "b9def43b1",
    title: "Irisan lemon melayang",
    text: "Lihat jarak antara lemon dan bibir gelas. Keduanya tampak menggantung di udara. Teknik foto cepat juga bisa membekukan gerak, tetapi adegan ini dibuat dengan AI.",
    x: 69,
    y: 43,
  },
  // 94
  {
    file: "cda446a1e",
    title: "Lingkaran batang kelapa",
    text: "Susuri batang dari pasir sampai ke daun. Batangnya membuat putaran penuh sebelum tumbuh ke atas. Lengkungan itu sengaja diminta pada AI.",
    x: 64,
    y: 62,
  },
  // 95
  {
    file: "200c5c9fa",
    title: "Donat di bawah ekskavator",
    text: "Perhatikan taburan warna-warni pada roda merah muda. AI diminta mengganti roda alat berat dengan donat sambil mempertahankan tampilan tanah berlumpur.",
    x: 57,
    y: 69,
  },
  // 96
  {
    file: "7ffa69d9c",
    title: "Rantai yang bersilangan",
    text: "Ikuti rantai dari kedua ujung palang. Beberapa melintas di depan tiang tengah hingga sulit dibedakan mana yang menahan tiap baki. Susunan kusut itu disengaja.",
    x: 51,
    y: 48,
  },
  // 97
  {
    file: "3126dd2f7",
    title: "Dua lubang gitar",
    text: "Di bawah lubang utama ada lubang lain sebelum dudukan senar. Gitar khusus bisa punya desain unik. Pada gambar ini lubang kedua sengaja diminta kepada AI.",
    x: 50,
    y: 74,
  },
  // 98
  {
    file: "84f960310",
    title: "Pasangan sandal",
    text: "Perhatikan arah tali dan jarak tiap pasang sandal. Susunan yang sangat rapi juga mungkin dibuat manusia. Catatan pembuatannya menunjukkan bahwa gambar ini dibuat dengan AI.",
    x: 38,
    y: 57,
  },
  // 99
  {
    file: "839c59e7d",
    title: "Tali dan anyaman caping",
    text: "Ikuti tali dari paku ke kedua sisi topi. Tekstur serat bambu dan permukaan kayu yang lapuk terlihat alami, meski dihasilkan dari deskripsi tertulis.",
    x: 49,
    y: 21,
  },
);

export function isAI(id: number) {
  return !cards[id].link;
}

export function pic(id: number, show: boolean) {
  const { file, ...detail } = cards[id];
  return {
    url: "/quiz/" + file + ".jpg",
    ...(show ? detail : {}),
  };
}
