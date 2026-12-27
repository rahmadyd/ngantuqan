import type { Dictionary } from "./en";

/**
 * The Indonesian dictionary.
 *
 * Same shape as the English one, so a missing key is a build error rather
 * than an English sentence in the middle of an Indonesian page.
 *
 * Word order is Indonesian, not translated English: the eyebrow labels are
 * short, the sentences lead with the subject, and the tone stays warm and
 * plain the way the English copy is.
 */
export const id: Dictionary = {
  nav: {
    primary: "Utama",
    mobile: "Seluler",
    work: "Karya",
    services: "Layanan",
    shop: "Toko",
    about: "Tentang",
    contact: "Kontak",
    search: "Cari produk",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    siteMenu: "Menu situs",
    skipToContent: "Lompat ke konten",
    language: "Bahasa",
    switchTo: "Ganti ke {language}",
    startProject: "Mulai Proyek",
    home: "Beranda",
  },
  cart: {
    label: "Keranjang",
    count: "Keranjang, {count} item",
    countPlural: "Keranjang, {count} item",
  },
  common: {
    from: "Mulai",
    save: "Hemat {percent}%",
    view: "Lihat",
    details: "Detail",
    viewProject: "Lihat proyek",
    dayTurnaround: "Selesai {count} hari",
    typicalTurnaround: "Waktu pengerjaan",
    revisionPolicy: "Kebijakan revisi",
    days: "{count} hari",
    range: "{from} sampai {to}",
    fileFormat: "Format berkas",
    demoContent: "Konten demo",
    coverArtwork: "Ilustrasi sampul untuk {title}",
    previewArtwork: "Ilustrasi pratinjau untuk {title}",
    lastUpdated: "Terakhir diperbarui {date}",
    clearSearch: "Hapus pencarian",
    updatingResults: "Memperbarui hasil",
    loading: "Memuat halaman",
    previous: "Sebelumnya",
    next: "Berikutnya",
    page: "Halaman {number}",
    notTranslated:
      "Dokumen ini diterbitkan dalam bahasa Inggris. Terjemahannya sedang disiapkan.",
  },
  hero: {
    eyebrow: "Pembuka",
    title: "Ilustrasi original untuk setiap proyek.",
    lede: "ngantuqan membuat karya original dengan harga jelas, proses sederhana, dan serah terima lengkap.",
    ctaWork: "Lihat karya",
    ctaDiscover: "Jelajahi karya",
    ctaContact: "Mulai proyek",
    statProjects: "Proyek selesai",
    statClients: "Klien senang",
    artworkCaption: "Ilustrasi placeholder. Ganti sebelum rilis.",
  },
  works: {
    eyebrow: "Karya pilihan",
    title: "Proyek yang telah kami selesaikan",
    lede: "Sebagian karya terbaru kami. Setiap proyek dibuat sesuai kebutuhan klien dan diserahkan siap pakai.",
    button: "Lihat semua karya",
    link: "Buka portofolio lengkap",
    emptyTitle: "Belum ada karya pilihan",
    emptyDescription:
      "Proyek yang sudah diterbitkan akan tampil di sini. Telusuri portofolio untuk melihat karya terbaru.",
  },
  servicesOverview: {
    eyebrow: "Layanan",
    title: "Jasa ilustrasi custom",
    lede: "Karya original, harga jelas, hasil akhir jelas, dan waktu pengerjaan jelas sejak awal.",
    emptyTitle: "Belum ada layanan yang dipublikasikan",
    emptyDescription:
      "Layanan ilustrasi akan tampil di sini.",
  },
  studio: {
    eyebrow: "Studio",
    title: "Satu seniman, karya original, perhatian penuh.",
    body1: "ngantuqan adalah seniman ilustrasi independen yang membuat karya original untuk proyek Anda. Kami membentuk setiap pekerjaan sesuai kebutuhan Anda, dari sketsa awal sampai file akhir diserahkan.",
    body2: "Sebelum mulai, kami memastikan tema, format, anggaran, dan jadwal sudah sama-sama jelas, supaya hasilnya sesuai harapan dan tidak ada kejutan di tengah jalan.",
    button: "Kenali kami",
    quote:
      "Anda berhak tahu apa yang akan didapat sebelum proyek dimulai.",
    quoteAttribution: "Komitmen kami",
    link: "Hubungi kami",
  },
  products: {
    eyebrow: "Toko",
    title: "Produk tersedia",
    lede: "Barang buatan ngantuqan yang bisa langsung Anda beli.",
    button: "Kunjungi toko",
    emptyTitle: "Belum ada produk",
    emptyDescription:
      "Produk baru akan tampil di sini saat siap.",
  },
  why: {
    eyebrow: "Mengapa",
    title: "Empat hal yang kami pegang",
    reasons: [
      {
        title: "Karya original",
        body: "Setiap pekerjaan dimulai dari karya yang dibuat untuk proyek, bukan stok siap pakai.",
      },
      {
        title: "File siap pakai",
        body: "Kami memeriksa format, skala, dan kebutuhan serah terima proyek.",
      },
      {
        title: "Komunikasi jelas",
        body: "Anda selalu tahu perkembangan proyek, dan kendala kami sampaikan sejak dini.",
      },
      {
        title: "Harga transparan",
        body: "Biaya, lingkup, dan jadwal disepakati sebelum pekerjaan dimulai.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimoni",
    title: "Kata klien kami",
    emptyTitle: "Belum ada catatan klien",
    emptyDescription:
      "Masukan terverifikasi dari proyek yang telah selesai akan tampil di sini.",
  },
  cta: {
    eyebrow: "Mari bekerja sama",
    title1: "Butuh karya original?",
    title2: "Ceritakan kebutuhan Anda, kami siapkan penawarannya.",
    lede: "Kirimkan tema, ide awal, atau referensi yang Anda punya. Kami akan membalas dengan pertanyaan lanjutan serta perkiraan lingkup dan biaya dalam dua hari kerja.",
    button: "Mulai proyek",
    secondary: "Lihat layanan",
  },
  footer: {
    navigate: "Navigasi",
    elsewhere: "Di tempat lain",
    legal: "Legal",
    rights: "© {year} ngantuqan. Seluruh hak cipta dilindungi.",
    email: "Surel",
  },
  work: {
    eyebrow: "Portofolio",
    metaDescription:
      "Ilustrasi original dari ngantuqan.",
    title: "Karya kami.",
    lede: "Telusuri karya original. Saring menurut kategori atau cari berdasarkan judul.",
    filterAll: "Semua karya",
    searchPlaceholder: "Cari proyek berdasarkan judul",
    searchLabel: "Cari proyek berdasarkan judul",
    emptyTitle: "Tidak ada proyek yang cocok",
    emptyDescription:
      "Coba kategori lain, atau hapus pencarian untuk melihat semua yang sudah terbit.",
    clearFilters: "Hapus filter",
    category: "Kategori",
    year: "Tahun",
    client: "Klien",
    inProgress: "Sedang berjalan",
    projectFallback: "Proyek",
    designFallback: "Desain",
    galleryEyebrow: "Karya Akhir",
    galleryTitle: "Galeri",
    galleryAlt: "karya {title}",
    ctaEyebrow: "Ingin proyek serupa?",
    ctaTitle: "Mulai proyek serupa",
    relatedEyebrow: "Proyek Terkait",
    relatedTitle: "Lain yang serupa",
    related: "Karya terkait",
    next: "Proyek berikutnya",
    previous: "Proyek sebelumnya",
    servicesTitle: "Layanan",
    contactTitle: "Butuh yang seperti ini?",
    contactLede:
      "Ceritakan proyek Anda. Kami akan membalas dengan pertanyaan, perkiraan lingkup, dan jadwal yang realistis.",
    contactButton: "Mulai proyek",
    deliverables: "Yang Anda dapatkan",
    gallery: "Galeri",
  },
  shop: {
    buyOnLynk: "Beli di Lynk.id",
    buyOnGumroad: "Beli di Gumroad",
    noPurchaseLinks: "Tautan pembelian belum tersedia.",
    externalDelivery: "Pembayaran dan unduhan diproses oleh toko yang kamu pilih.",
    eyebrow: "Toko",
    metaDescription:
      "Produk dari ngantuqan. Ilustrasi original, siap dibeli.",
    title: "Produk buatan ngantuqan.",
    lede: "Ilustrasi original, dijadikan produk. Telusuri barang yang tersedia, lihat isinya, dan beli. Barang fisik dikirim dari Indonesia; produk digital unduh seketika.",
    filterAll: "Semua produk",
    searchPlaceholder: "Cari produk berdasarkan judul...",
    searchLabel: "Cari produk berdasarkan judul",
    sort: "Urutkan",
    sortNewest: "Terbaru",
    sortPriceAsc: "Harga, terendah ke tertinggi",
    sortPriceDesc: "Harga, tertinggi ke terendah",
    emptyTitle: "Belum ada apa-apa di sini",
    emptyDescription:
      "Tidak ada produk yang cocok dengan filter ini. Coba kategori lain, atau hapus filter untuk menelusuri semuanya.",
    clearFilters: "Hapus filter",
    addToCart: "Tambah ke keranjang",
    addedToCart: "Masuk keranjang",
    buyNow: "Beli sekarang",
    downloadNote: "Unduh seketika setelah pembayaran dikonfirmasi",
    download: "Unduh",
    readyToSave: "{file}: siap, klik untuk menyimpan",
    license: "Lisensi",
    printFormat: "Format cetak",
    includes: "Isinya",
    customTitle: "Mau karya custom?",
    customLede:
      "Kami membuat karya original sekitar tema, karakter, atau merekmu.",
    customButton: "Minta Desain Custom",
    description: "Deskripsi",
    backToShop: "Kembali ke toko",
    previewAlt: "pratinjau {title}",
    deliveryLabel: "Pengiriman",
    instantDownload: "Unduh seketika",
    licenseTitle: "Cara memakainya",
    licenseFallback:
      "Hak pakai dikonfirmasi sebelum pembelian atau pemesanan. Pembelian produk fisik tidak memindahkan hak cipta kecuali disetujui tertulis.",
    licenseLink: "Baca Lisensi lengkapnya",
    stickerType: "Jenis stiker",
    stickerSize: "Ukuran",
    material: "Bahan",
    waterproof: "Tahan air",
    packContents: "Isi paket",
    packageType: "Tipe paket",
    sizeGuide: "Panduan ukuran",
    careInstructions: "Cara perawatan",
    inStock: "Stok ada",
    outOfStock: "Stok habis",
    lowStock: "Sisa {count}",
    preOrder: "Pre-order",
    estimatedShip: "Dikirim dalam {count} hari kerja",
    shippingInfo: "Dikirim dari Indonesia. Ongkir flat di dalam negeri; luar negeri dihitung di checkout.",
  },
  services: {
    eyebrow: "Layanan",
    metaDescription:
      "Jasa ilustrasi custom dari ngantuqan. Karya original untuk setiap proyek.",
    title: "Ilustrasi custom.",
    lede: "Setiap layanan punya harga, daftar hasil kerja, dan waktu pengerjaan yang jelas, jadi Anda tahu apa yang dipesan sebelum memesan.",
    allServices: "Semua layanan",
    serviceFallback: "Layanan",
    turnaround: "Waktu pengerjaan",
    daysValue: "{count} hari",
    roundsFallback: "2 putaran",
    includedEyebrow: "Yang termasuk",
    includedTitle: "Semua isi paketnya",
    includedLede:
      "Setiap paket untuk layanan ini mencakup hasil kerja berikut.",
    packages: "Paket",
    packagesTitle: "Pilih paket Anda",
    packagesLede:
      "Harga tetap, lingkup tetap. Pilih yang pas, atau kirim brief dan kami hitungkan khusus.",
    mostPopular: "Paling populer",
    fixedPrice: "Harga tetap, belum termasuk pajak yang berlaku",
    orderPackage: "Pesan paket ini",
    orderThis: "Pesan Layanan Ini",
    orderTitle: "Ceritakan proyek {title} Anda.",
    orderLede:
      "Semakin banyak yang Anda bagikan, semakin akurat penawaran kami. Tidak ada yang mengikat di sini. Kami balas dengan pertanyaan, jadwal, dan harga tetap.",
    price: "Harga",
    delivery: "Pengerjaan",
    revisions: "Revisi",
    round: "putaran",
    rounds: "putaran",
    features: "Yang termasuk",
    faq: "FAQ",
    faqTitle: "Pertanyaan yang sering muncul",
    faqItems: [
      {
        question: "Apa yang perlu saya siapkan?",
        answer:
          "Tema, sketsa kasar atau referensi, kegunaan karya, anggaran, serta ukuran atau gaya yang sudah diketahui. Catatan kasar cukup.",
      },
      {
        question: "Bisa karya ini dipakai secara komersial?",
        answer:
          "Kami klarifikasi hak komersial sebelum kerja dimulai, supaya Anda tahu apa yang boleh dicetak, dijual, atau dibagikan. Ketentuan pastinya mengikuti paket atau perjanjian tertulis.",
      },
      {
        question: "Apa yang terjadi jika saya butuh perubahan setelah serah terima?",
        answer:
          "Putaran revisi di paket Anda sudah mencakup tahap serah terima. Revisi tambahan dihitung terpisah dan tidak pernah dimulai tanpa persetujuan Anda.",
      },
      {
        question: "Bagaimana cara pembayarannya?",
        answer:
          "Harga tetap per paket. Setelah lingkup disetujui, kami kirim detail pembayaran, dan kerja dimulai setelah pembayaran terkonfirmasi.",
      },
      {
        question: "Berkas apa yang saya terima?",
        answer:
          "Kami konfirmasi format berkas dan kebutuhan serah terima. Berkas sumber dan versi siap pakai diberikan jika disepakati.",
      },
      {
        question: "Bisa membantu memilih format yang tepat?",
        answer:
          "Bisa. Kami meninjau jenis output, ukuran, warna, dan skala karya sebelum mulai.",
      },
    ],
    contactTitle: "Siap mulai?",
    contactLede:
      "Kirim briefnya. Kami balas dengan pertanyaan, jadwal, dan harga tetap.",
  },
  about: {
    eyebrow: "Tentang ngantuqan",
    metaDescription:
      "ngantuqan adalah seniman ilustrasi independen yang membuat karya original.",
    title: "Seniman ilustrasi independen.",
    lede1: "ngantuqan bekerja bersama bisnis, kreator, dan organisasi yang membutuhkan karya original.",
    lede2:
      "Kami percaya hasil yang baik datang dari brief yang jelas, proses yang terbuka, dan serah terima yang lengkap.",
    visionEyebrow: "Visi",
    vision: "Karya original yang memberi merek suara visual yang berbeda.",
    missionEyebrow: "Misi",
    mission:
      "Membuat ilustrasi original, menjelaskan keputusan desainnya, dan menyerahkan file yang siap dipakai.",
    philosophyEyebrow: "Prinsip",
    philosophyTitle: "Empat prinsip kerja kami",
    philosophy: [
      {
        title: "Brief jadi acuan",
        body: "Jenis output, format, anggaran, dan tenggat ikut menentukan karya, jadi kami membahasnya sejak awal.",
      },
      {
        title: "Keputusan dijelaskan",
        body: "Anda berhak memahami alasan di balik setiap pilihan desain, supaya bisa mempertahankannya sendiri.",
      },
      {
        title: "Serah terima lengkap",
        body: "File akhir, catatan, dan penjelasan singkat kami serahkan agar Anda bisa memakainya tanpa hambatan.",
      },
      {
        title: "Kapasitas terjaga",
        body: "Kami mengambil proyek sebanyak yang bisa dikerjakan dengan baik, supaya kualitas dan jadwal tetap terjaga.",
      },
    ],
    workflowEyebrow: "Alur kerja",
    workflowTitle: "Cara sebuah proyek berjalan",
    workflow: [
      {
        title: "Diskusi",
        body: "Diskusi singkat dan brief tertulis. Kami menanyakan produk mana yang akan memakai karya, siapa yang melihatnya, dan perasaan apa yang diinginkan.",
      },
      {
        title: "Kesepakatan",
        body: "Harga tetap, daftar hasil akhir, dan tanggal serah terima disepakati sebelum pengerjaan dimulai.",
      },
      {
        title: "Pengerjaan",
        body: "Satu arah dikembangkan dengan matang dan ditampilkan dalam konteks pemakaiannya.",
      },
      {
        title: "Revisi",
        body: "Putaran revisi terstruktur sesuai brief, dengan penjelasan di setiap perubahan.",
      },
      {
        title: "Serah terima",
        body: "File akhir dan panduan pemakaian diserahkan agar tim Anda bisa langsung menggunakannya.",
      },
    ],
    closingTitle: "Punya proyek di pikiran?",
    closingLede:
      "Kirim brief atau ide awal Anda. Kami balas dengan pertanyaan, lingkup kerja, dan harga.",
    closingButton: "Mulai proyek",
    closingAlt: "Karya ilustrasi original dalam palet ngantuqan",
  },
  contact: {
    eyebrow: "Kontak",
    metaDescription:
      "Hubungi ngantuqan untuk membahas proyek, kolaborasi, atau pesanan.",
    title: "Ceritakan kebutuhan Anda.",
    lede:
      "Brief lengkap, ide awal, atau sekadar referensi, semuanya bisa jadi titik mulai. Kami akan membalas dengan pertanyaan lanjutan dan perkiraan biaya yang jujur.",
    email: "Surel",
    responseTime: "Waktu balas",
    responseValue: "Dua hari kerja",
    goodToInclude: "Baik untuk disertakan",
    goodToIncludeBody:
      "Apa yang ingin dibuat, untuk siapa, kapan dibutuhkan, dan perkiraan anggaran.",
    packageTitle: "Lebih suka langsung memilih paket?",
    packageBody:
      "Setiap layanan punya harga tetap dan waktu pengerjaan yang jelas. Pilih yang sesuai dan lewati diskusi lingkup.",
    packageLink: "Lihat layanan",
    templateTitle: "Belum siap menulis brief?",
    templateBody:
      "Lihat produk di toko kami untuk mengenal gaya kerja kami.",
    templateLink: "Kunjungi toko",
    receivedTitle: "Pesan Anda diterima",
    reference: "Nomor referensi Anda {reference}",
    couldNotSend: "Kami tidak bisa mengirimkan",
    fullName: "Nama lengkap",
    emailAddress: "Alamat surel",
    companyBrand: "Nama perusahaan / merek",
    inquiryType: "Jenis pertanyaan",
    subject: "Perihal",
    message: "Pesan",
    messageMax: "Maksimal {count}",
    messageHint:
      "Ceritakan proyeknya, jadwalnya, dan seperti apa hasilnya menurut Anda.",
    send: "Kirim pesan",
    sending: "Mengirim...",
    replyWithin: "Kami membalas dalam dua hari kerja.",
    inquiryTypeLabels: {
      GENERAL: "Pertanyaan umum",
      ILLUSTRATION: "Proyek ilustrasi",
      LOGO: "Karya original",
      CUSTOM: "Ilustrasi custom",
      OTHER: "Lainnya",
    },
    validation: {
      nameRequired: "Mohon isi nama lengkap Anda.",
      nameTooLong: "Nama itu terlalu panjang.",
      emailRequired: "Mohon isi alamat surel Anda.",
      emailInvalid: "Mohon isi alamat surel yang valid.",
      companyTooLong: "Nama perusahaan itu terlalu panjang.",
      inquiryTypeRequired: "Mohon pilih jenis pertanyaan.",
      subjectRequired: "Mohon isi subjek singkat.",
      subjectTooLong: "Perihal itu terlalu panjang.",
      messageRequired: "Mohon ceritakan sedikit lebih banyak. Minimal 20 karakter.",
      messageTooLong: "Pesan itu terlalu panjang.",
    },
  },
  order: {
    briefReceived: "Brief diterima",
    thanks: "Terima kasih. Brief Anda sudah ada di tangan kami.",
    lede:
      "Kami baca setiap brief sendiri. Anda akan mendengar kembali dalam dua hari kerja, lengkap dengan pertanyaan, jadwal, dan harga tetap.",
    reference: "Nomor referensi",
    submitted: "Brief terkirim",
    backToHome: "Kembali ke beranda",
    couldNotSend: "Brief itu belum bisa dikirim",
    websiteLabel: "Situs web",
    aboutYou: "Tentang Anda",
    theProject: "Proyeknya",
    serviceLabel: "Layanan",
    requiredDeliverables: "Hasil kerja yang dibutuhkan",
    projectDescriptionHint:
      "Jenis proyek, tema, deliverables, ukuran karya, format, referensi. Ide mentah cukup.",
    targetAudienceLabel: "Target audiens",
    targetAudiencePlaceholder: "Contoh: penggemar, anggota tim, atau pelanggan",
    designReferences: "Referensi desain",
    designReferencesHint:
      "Tautan, gambar, merek, atau karya yang nuansanya Anda sukai.",
    preferredColors: "Warna yang disukai",
    preferredColorsHint:
      "Palet, suasana, atau warna dihindari.",
    budget: "Anggaran (IDR)",
    optional: "Opsional",
    deadline: "Tenggat",
    referenceFile: "Berkas referensi",
    removeFile: "Hapus berkas yang dilampirkan",
    backToService: "Kembali ke {service}",
    pageTitle: "Pesanan {service}",
    notFound: "Pesanan tidak ditemukan",
    projectBrief: "Brief proyek",
    noPaymentYet: "Belum ada pembayaran",
    differentService: "Butuh layanan lain?",
    packagePriceNote:
      "Memilih paket mengunci harganya. Dibiarkan terbuka berarti kami kirim penawaran dulu.",
    fileSizeNote:
      "Maksimal {size}. Disimpan privat dan hanya terlihat studio.",
    form: {
      name: "Nama Anda",
      email: "Surel",
      company: "Perusahaan",
      companyHint: "Opsional. Membantu kami memahami konteksnya.",
      package: "Paket",
      packageUnsure: "Belum yakin, tolong hitungkan",
      projectDescription: "Apa yang sedang Anda buat?",
      projectDescriptionHint:
        "Jenis proyek, tema, deliverables, ukuran karya, format, referensi. Ide mentah cukup.",
      targetAudience: "Untuk siapa?",
      targetAudienceHint:
        "Siapa yang akan memakainya, dan apa yang perlu mereka lakukan.",
      deliverables: "Ada lagi?",
      deliverablesHint:
        "Apa pun di luar lingkup paket: format tambahan, ukuran tambahan, halaman tambahan.",
      attachments: "Lampiran",
      attachmentsHint: "Opsional: mood board, referensi, atau dokumen brief.",
      noPayment: "Belum ada pembayaran. Kami balas dengan penawaran dulu.",
      send: "Kirim brief",
      sending: "Mengirim...",
    },
  },
  checkout: {
    title: "Checkout",
    metaDescription: "Tinjau keranjang Anda dan buat pesanan.",
    eyebrow: "Checkout",
    heading: "Hampir milik Anda.",
    lede: "Tanpa akun, tanpa formulir kartu. Kami menerima pesanan Anda, Anda menerima detail pembayaran lewat surel, dan berkasnya terbuka begitu pembayaran terkonfirmasi.",
    emptyTitle: "Keranjang Anda kosong",
    emptyBody: "Telusuri toko dan tambahkan template untuk memulai.",
    browseShop: "Lihat toko",
    orderSummary: "Ringkasan pesanan",
    yourDetails: "Data Anda",
    detailsLede:
      "Kami mengirim tautan unduhan ke alamat ini. Tidak perlu akun.",
    couldNotPlace: "Pesanan itu belum bisa dibuat",
    removeOne: "Kurangi satu {title}",
    addOne: "Tambah satu {title}",
    removeItem: "Hapus {title} dari keranjang",
    subtotal: "Subtotal",
    total: "Total",
    remove: "Hapus",
    checkout: "Checkout",
    transferNote:
      "Total akhir dikonfirmasi saat pesanan dibuat, dan pembayaran lewat transfer bank. Kami memverifikasinya manual.",
    name: "Nama Anda",
    email: "Surel",
    submit: "Buat pesanan",
    placing: "Membuat pesanan...",
    errors: "Terjadi kesalahan",
  },
  orderConfirmation: {
    ready: "Berkas Anda siap.",
    waiting: "Kami menunggu pembayaran.",
    readyLede:
      "Unduh di bawah. Setiap tautan ditandatangani dan berlaku dua menit, jadi mintalah tautan baru kapan pun Anda membutuhkannya.",
    waitingLede:
      "Pesanan Anda sudah kami terima. Detail pembayaran ada di bawah, dan kami mengonfirmasi pembayaran secara manual, biasanya dalam satu hari kerja.",
    orderNumber: "Nomor pesanan",
    reference: "Referensi",
    download: "Unduh",
    nextSteps: "Apa selanjutnya",
  },
  orderAccess: {
    title: "Cari pesanan Anda",
    body: "Masukkan nomor pesanan dan alamat surel yang Anda pakai. Tidak ada akun untuk masuk. Pasangan itulah yang membuktikan pesanan itu milik Anda.",
    orderNumber: "Nomor pesanan",
    email: "Surel",
    submit: "Cari pesanan saya",
    finding: "Mencari...",
  },
  actions: {
    checkFields: "Periksa kolom yang ditandai.",
    checkFieldsRetry: "Periksa kolom yang ditandai lalu coba lagi.",
    contactNoDatabase:
      "Formulir kontak belum terhubung ke basis data. Silakan kirim surel langsung dan kami akan membalas.",
    contactSaveFailed:
      "Terjadi masalah di sisi kami dan pesan Anda belum tersimpan. Silakan kirim surel langsung dan kami akan membalas.",
    contactReceived:
      "Terima kasih. Pesan Anda sudah masuk. Kami membalas dalam dua hari kerja.",
    contactSavedNoEmail:
      "Terima kasih. Pesan Anda sudah tersimpan. Notifikasi surel belum dikonfigurasi, tapi pesan Anda sudah kami terima.",
    orderNoDatabase:
      "Formulir brief belum terhubung ke basis data. Silakan kirim surel langsung dan kami akan membalas.",
    orderBriefReceived:
      "Terima kasih. Brief Anda sudah kami terima. Kami membalas dalam dua hari kerja.",
    orderSaveFailed:
      "Terjadi masalah di sisi kami dan brief Anda belum tersimpan. Silakan kirim surel langsung dan kami akan membalas.",
    serviceUnavailable:
      "Layanan itu sudah tidak tersedia. Silakan pilih yang lain.",
    packageUnavailable:
      "Paket itu sudah tidak tersedia. Silakan pilih yang lain.",
    checkoutNoDatabase:
      "Checkout belum terhubung ke basis data. Silakan kirim surel dan kami akan mengirim berkas bersama invoice Anda.",
    cartUnreadable:
      "Keranjang Anda tidak bisa dibaca. Silakan tambahkan produknya lagi.",
    orderNotFound: "Pesanan itu tidak ditemukan.",
    orderNotPlaced:
      "Pesanan itu belum bisa dibuat. Silakan kirim surel dan kami akan menanganinya untuk Anda.",
    orderCannotBePaid:
      "Pesanan ini tidak bisa dibayar secara online. Silakan kirim surel dan kami akan mengirimi cara pembayaran.",
    orderPairNotFound:
      "Kami tidak menemukan pesanan dengan nomor dan alamat surel itu. Periksa keduanya, atau kirim surel dan kami akan mencarinya.",
    requestUnreadable: "Permintaan itu tidak bisa dibaca.",
    accessExpired:
      "Akses Anda ke pesanan ini sudah kedaluwarsa. Masukkan lagi nomor pesanan dan alamat surel Anda.",
    notPaid: "Pesanan ini belum dibayar.",
    downloadUnavailable: "Unduhan itu tidak tersedia.",
  },
  rateLimit: {
    contact:
      "Anda sudah mengirim beberapa pesan. Mohon tunggu sebentar sebelum mengirim lagi",
    orderBrief:
      "Anda sudah mengirim beberapa brief. Mohon tunggu sebentar sebelum mengirim lagi",
    checkout:
      "Anda sudah membuat beberapa pesanan dari koneksi ini. Mohon tunggu sebentar sebelum membuat pesanan lagi",
    orderLookup:
      "Percobaan sudah terlalu banyak. Mohon tunggu sebentar sebelum mencoba lagi",
    download:
      "Permintaan unduhan sudah terlalu banyak. Mohon tunggu sebentar sebelum mencoba lagi",
    retryInOne:
      "Silakan coba lagi dalam sekitar {minutes} menit, atau kirim surel dan kami akan langsung menindaklanjuti.",
    retryInMany:
      "Silakan coba lagi dalam sekitar {minutes} menit, atau kirim surel dan kami akan langsung menindaklanjuti.",
  },
  legal: {
    eyebrow: "Legal",
    privacyTitle: "Kebijakan Privasi",
    termsTitle: "Syarat dan Ketentuan",
    refundTitle: "Kebijakan Pengembalian Dana",
    licenseTitle: "Lisensi Produk Digital",
    privacyMetaDescription:
      "Cara ngantuqan mengumpulkan, memakai, dan melindungi informasi yang Anda bagikan lewat situs ini.",
    termsMetaDescription:
      "Ketentuan yang berlaku saat Anda memakai situs ngantuqan, memesan ilustrasi original, atau membeli produk.",
    refundMetaDescription:
      "Kebijakan pengembalian dana untuk produk dari ngantuqan, dan cara pengembalian dana pada jasa ilustrasi yang dipesan.",
    licenseMetaDescription:
      "Lisensi yang berlaku untuk produk digital dari ngantuqan. Karya custom memakai ketentuan tertulis terpisah.",
  },
  availability: {
    maintenanceLabel: "Pemeliharaan",
    maintenanceNote:
      "Halaman ini akan terbuka sendiri setelah pembaruan selesai.",
    unavailableTitle: "Halaman ini sedang dijeda",
    unavailableBody:
      "Studio mematikan halaman ini untuk sementara. Bagian lain situs masih bisa dibuka.",
    backHome: "Kembali ke beranda",
  },
  errors: {
    oops: "Ups",
    digest: "Referensi: {digest}",
    notFoundTitle: "Halaman itu tidak ditemukan",
    notFoundBody:
      "Tautannya mungkin sudah kedaluwarsa, atau halamannya sudah pindah. Ini beberapa tempat yang layak dibuka.",
    notFoundHome: "Kembali ke beranda",
    notFoundWork: "Lihat karya kami",
    serverErrorHeading: "Ada yang salah di sisi kami",
    serverErrorBody:
      "Halaman gagal dimuat. Mencoba lagi biasanya menyelesaikannya. Kalau terus terjadi, kirim surel ke kami dan kami perbaiki.",
    tryAgain: "Coba lagi",
    goHome: "Ke beranda",
    suggestedPages: "Halaman yang mungkin Anda cari",
  },
};
