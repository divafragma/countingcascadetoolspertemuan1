import { CaseData } from '../types';

export const DEFAULT_CASES: CaseData[] = [
  {
    caseId: 'CC-DEMO-01',
    title: 'Pemilihan Pengurus Yayasan Pendidikan',
    topic: 'Kaidah Pencacahan',
    subtopic: 'Aturan Pengisian Tempat (Filling Slots) & Perkalian',
    difficulty: 'Sedang',
    status: 'Active',
    usageCount: 12,
    text: 'Suatu yayasan pendidikan akan menyusun pengurus harian yang terdiri atas Ketua, Sekretaris, dan Bendahara. Terdapat 3 calon ketua, 2 calon sekretaris, dan 2 calon bendahara yang telah lolos verifikasi berkas. Dengan syarat tidak ada jabatan rangkap dan setiap orang hanya mendaftar pada satu posisi yang dipilih, berapa banyak susunan pengurus harian yang dapat dibentuk?',
    options: [
      'A. 7 susunan',
      'B. 10 susunan',
      'C. 12 susunan',
      'D. 14 susunan',
      'E. 24 susunan'
    ],
    answerKey: 'C (12 susunan — 3 × 2 × 2)', // Kunci jawaban HANYA untuk Mode Guru
    informationBlocks: [
      {
        id: 'ib-1-1',
        label: 'Konteks Kasus',
        value: 'Penyusunan Pengurus Harian Yayasan Pendidikan',
        description: 'Yayasan menyusun susunan kepengurusan struktural resmi.',
        order: 1,
        type: 'REVEAL',
        highlightText: 'Suatu yayasan pendidikan akan menyusun pengurus harian'
      },
      {
        id: 'ib-1-2',
        label: 'Posisi / Jabatan yang Dibutuhkan',
        value: '3 Posisi (Ketua, Sekretaris, Bendahara)',
        description: 'Tiga posisi kepengurusan yang harus diisi secara berurutan.',
        order: 2,
        type: 'CATEGORY',
        highlightText: 'Ketua, Sekretaris, dan Bendahara'
      },
      {
        id: 'ib-1-3',
        label: 'Ketersediaan Calon per Posisi',
        value: '3 Calon Ketua, 2 Calon Sekretaris, 2 Calon Bendahara',
        description: 'Kandidat spesifik yang melamar untuk masing-masing posisi.',
        order: 3,
        type: 'SEQUENCE',
        highlightText: '3 calon ketua, 2 calon sekretaris, dan 2 calon bendahara'
      },
      {
        id: 'ib-1-4',
        label: 'Ketentuan & Batasan Khusus',
        value: 'Tidak ada jabatan rangkap dan setiap calon hanya pada satu posisi.',
        description: 'Kandidat antarposisi saling independen dan eksklusif.',
        order: 4,
        type: 'HIGHLIGHT',
        highlightText: 'tidak ada jabatan rangkap'
      }
    ],
    explorationBlocks: [
      {
        id: 'eb-1-1',
        type: 'CONTEXT',
        title: 'Konteks Organisasi & Latar Belakang',
        content: 'Yayasan pendidikan mengadakan pemungutan suara internal untuk menetapkan jajaran pengurus harian baru periode mendatang.',
        order: 1
      },
      {
        id: 'eb-1-2',
        type: 'OBJECTS',
        title: 'Daftar Posisi yang Hendak Diisi',
        content: 'Terdapat 3 slot jabatan struktural: (1) Ketua, (2) Sekretaris, dan (3) Bendahara.',
        order: 2
      },
      {
        id: 'eb-1-3',
        type: 'CHOICES',
        title: 'Ketersediaan Kandidat Calon Terpilih',
        content: 'Setiap posisi memiliki kumpulan kandidat yang terpisah: Posisi Ketua (3 orang), Posisi Sekretaris (2 orang), Posisi Bendahara (2 orang).',
        order: 3
      },
      {
        id: 'eb-1-4',
        type: 'CONDITIONS',
        title: 'Kondisi & Batasan Pengisian Slot',
        content: 'Satu orang calon hanya boleh memegang tepat satu posisi dan tidak diperkenankan merangkap jabatan.',
        order: 4
      },
      {
        id: 'eb-1-5',
        type: 'STRUCTURE',
        title: 'Peta Struktur Hubungan Kasus',
        content: 'Alur pemilihan bercabang secara mandiri dari penetapan Ketua, Sekretaris, hingga Bendahara.',
        order: 5
      }
    ],
    relationData: {
      title: 'Struktur Pemilihan Pengurus',
      type: 'tree',
      nodes: [
        {
          id: 'n1',
          label: 'PENGURUS HARIAN',
          type: 'root',
          children: [
            {
              id: 'n2',
              label: 'KETUA (3 Calon)',
              type: 'category',
              children: [
                { id: 'n2-1', label: 'Kandidat K1', type: 'item' },
                { id: 'n2-2', label: 'Kandidat K2', type: 'item' },
                { id: 'n2-3', label: 'Kandidat K3', type: 'item' }
              ]
            },
            {
              id: 'n3',
              label: 'SEKRETARIS (2 Calon)',
              type: 'category',
              children: [
                { id: 'n3-1', label: 'Kandidat S1', type: 'item' },
                { id: 'n3-2', label: 'Kandidat S2', type: 'item' }
              ]
            },
            {
              id: 'n4',
              label: 'BENDAHARA (2 Calon)',
              type: 'category',
              children: [
                { id: 'n4-1', label: 'Kandidat B1', type: 'item' },
                { id: 'n4-2', label: 'Kandidat B2', type: 'item' }
              ]
            }
          ]
        }
      ],
      notes: 'Setiap pengisian slot jabatan berlangsung saling melengkapi dalam satu rangkaian susunan.'
    }
  },
  {
    caseId: 'CC-DEMO-02',
    title: 'Penyusunan Jadwal Ujian Praktik Laboratorium',
    topic: 'Kaidah Pencacahan',
    subtopic: 'Permutasi & Penataan Berurutan',
    difficulty: 'Sedang',
    status: 'Active',
    usageCount: 8,
    text: 'Laboratorium Komputer memiliki 4 sesi waktu berurutan pada hari Senin untuk menguji 4 kelompok siswa yang berbeda (Kelompok A, Kelompok B, Kelompok C, dan Kelompok D). Jika Kelompok A disyaratkan selalu tampil pada sesi pertama untuk pembukaan, ada berapa kemungkinan urutan jadwal pelaksanaan ujian praktik yang dapat disusun?',
    options: [
      'A. 4 susunan',
      'B. 6 susunan',
      'C. 12 susunan',
      'D. 24 susunan',
      'E. 48 susunan'
    ],
    answerKey: 'B (6 susunan — 1 × 3 × 2 × 1 = 6)',
    informationBlocks: [
      {
        id: 'ib-2-1',
        label: 'Konteks Kasus',
        value: 'Penjadwalan 4 Sesi Ujian Praktik Laboratorium Komputer',
        description: 'Penataan urutan kelompok pada slot waktu berurutan.',
        order: 1,
        type: 'REVEAL',
        highlightText: '4 sesi waktu berurutan pada hari Senin'
      },
      {
        id: 'ib-2-2',
        label: 'Objek Kelompok Siswa',
        value: '4 Kelompok (Kelompok A, B, C, D)',
        description: 'Elemen kelompok yang harus dijadwalkan secara bergiliran.',
        order: 2,
        type: 'CATEGORY',
        highlightText: '4 kelompok siswa yang berbeda (Kelompok A, Kelompok B, Kelompok C, dan Kelompok D)'
      },
      {
        id: 'ib-2-3',
        label: 'Syarat Terikat (Fixed Constraint)',
        value: 'Kelompok A harus menempati Sesi 1',
        description: 'Sesi pertama telah terkunci secara definitif untuk Kelompok A.',
        order: 3,
        type: 'HIGHLIGHT',
        highlightText: 'Kelompok A disyaratkan selalu tampil pada sesi pertama'
      },
      {
        id: 'ib-2-4',
        label: 'Sesi Bebas Tersisa',
        value: 'Sesi 2, Sesi 3, Sesi 4 untuk Kelompok B, C, D',
        description: 'Tiga slot waktu tersisa untuk diisi oleh 3 kelompok lainnya.',
        order: 4,
        type: 'SEQUENCE',
        highlightText: 'urutan jadwal pelaksanaan ujian praktik'
      }
    ],
    explorationBlocks: [
      {
        id: 'eb-2-1',
        type: 'CONTEXT',
        title: 'Konteks Kegiatan Praktikum',
        content: 'Ujian praktik komputer dilaksanakan dalam format satu per satu kelompok secara berurutan dari sesi awal hingga sesi akhir.',
        order: 1
      },
      {
        id: 'eb-2-2',
        type: 'OBJECTS',
        title: 'Identifikasi Sesi & Partisipan',
        content: 'Ada 4 sesi waktu (Sesi I, Sesi II, Sesi III, Sesi IV) dan 4 kelompok peserta ujian.',
        order: 2
      },
      {
        id: 'eb-2-3',
        type: 'CONDITIONS',
        title: 'Kondisi Khusus Posisi Sesi Pertama',
        content: 'Sesi I telah ditetapkan secara mutlak untuk Kelompok A. Oleh karena itu, posisi Sesi I tidak lagi diperebutkan oleh kelompok lain.',
        order: 3
      },
      {
        id: 'eb-2-4',
        type: 'CHOICES',
        title: 'Ketersediaan Slot untuk Sisa Kelompok',
        content: 'Kelompok B, C, dan D akan menempati Sesi II, Sesi III, dan Sesi IV secara berurutan tanpa pengulangan.',
        order: 4
      },
      {
        id: 'eb-2-5',
        type: 'STRUCTURE',
        title: 'Pemetaan Urutan Sesi Waktu',
        content: 'Hubungan penempatan linear berurutan dari Sesi 1 [Terkunci: A] → Sesi 2 [B/C/D] → Sesi 3 → Sesi 4.',
        order: 5
      }
    ],
    relationData: {
      title: 'Pemetaan Slot Sesi Ujian',
      type: 'sequence',
      nodes: [
        {
          id: 's1',
          label: 'SESI I (Terkunci: Kelompok A)',
          type: 'condition',
          children: []
        },
        {
          id: 's2',
          label: 'SESI II (Pilihan: B / C / D)',
          type: 'category',
          children: []
        },
        {
          id: 's3',
          label: 'SESI III (Sisa 2 Kelompok)',
          type: 'category',
          children: []
        },
        {
          id: 's4',
          label: 'SESI IV (Sisa 1 Kelompok)',
          type: 'item',
          children: []
        }
      ],
      notes: 'Penempatan sesi bersifat linear dan berurutan (urutan berpengaruh).'
    }
  },
  {
    caseId: 'CC-DEMO-03',
    title: 'Kombinasi Paket Menu Kantin Sehat Sekolah',
    topic: 'Kaidah Pencacahan',
    subtopic: 'Kombinasi & Aturan Perkalian',
    difficulty: 'Mudah',
    status: 'Active',
    usageCount: 5,
    text: 'Kantin sehat sekolah menyediakan menu paket makan siang bergizi seimbang. Setiap siswa dapat memilih tepat 1 jenis makanan pokok (dari Nasi Putih, Nasi Merah), 1 jenis lauk utama (dari Ayam Panggang, Ikan Bakar, Tahu Tempe Bacem), dan 1 jenis minuman (dari Jus Jeruk, Air Mineral, Teh Tawar). Berapa banyak kombinasi variasi paket makan siang yang dapat dipilih oleh seorang siswa?',
    options: [
      'A. 8 variasi',
      'B. 12 variasi',
      'C. 18 variasi',
      'D. 24 variasi',
      'E. 36 variasi'
    ],
    answerKey: 'C (18 variasi — 2 × 3 × 3 = 18)',
    informationBlocks: [
      {
        id: 'ib-3-1',
        label: 'Kategori Makanan Pokok',
        value: '2 Pilihan (Nasi Putih, Nasi Merah)',
        description: 'Sumber karbohidrat yang disediakan kantin.',
        order: 1,
        type: 'CATEGORY',
        highlightText: '1 jenis makanan pokok (dari Nasi Putih, Nasi Merah)'
      },
      {
        id: 'ib-3-2',
        label: 'Kategori Lauk Utama',
        value: '3 Pilihan (Ayam Panggang, Ikan Bakar, Tahu Tempe Bacem)',
        description: 'Sumber protein utama dalam paket hidangan.',
        order: 2,
        type: 'CATEGORY',
        highlightText: '1 jenis lauk utama (dari Ayam Panggang, Ikan Bakar, Tahu Tempe Bacem)'
      },
      {
        id: 'ib-3-3',
        label: 'Kategori Minuman Sehat',
        value: '3 Pilihan (Jus Jeruk, Air Mineral, Teh Tawar)',
        description: 'Pilihan minuman pelengkap makan siang.',
        order: 3,
        type: 'CATEGORY',
        highlightText: '1 jenis minuman (dari Jus Jeruk, Air Mineral, Teh Tawar)'
      },
      {
        id: 'ib-3-4',
        label: 'Ketentuan Pemilihan Paket',
        value: 'Memilih tepat 1 item dari masing-masing kategori.',
        description: 'Setiap paket wajib memuat satu komponen dari ketiga kategori.',
        order: 4,
        type: 'HIGHLIGHT',
        highlightText: 'Setiap siswa dapat memilih tepat 1 jenis makanan pokok'
      }
    ],
    explorationBlocks: [
      {
        id: 'eb-3-1',
        type: 'CONTEXT',
        title: 'Konteks Penyusunan Paket Makanan',
        content: 'Program gizi kantin sekolah mengharuskan setiap siswa menyusun satu paket lengkap yang seimbang.',
        order: 1
      },
      {
        id: 'eb-3-2',
        type: 'OBJECTS',
        title: 'Tiga Komponen Wajib',
        content: 'Paket makanan terdiri atas 3 pilar: (1) Makanan Pokok, (2) Lauk Utama, dan (3) Minuman.',
        order: 2
      },
      {
        id: 'eb-3-3',
        type: 'CHOICES',
        title: 'Pilihan pada Masing-Masing Komponen',
        content: 'Komponen Pokok memiliki 2 opsi; Komponen Lauk memiliki 3 opsi; Komponen Minuman memiliki 3 opsi.',
        order: 3
      },
      {
        id: 'eb-3-4',
        type: 'STRUCTURE',
        title: 'Pohon Percabangan Pilihan',
        content: 'Setiap pilihan pada makanan pokok dapat dipasangkan secara bebas dengan pilihan lauk dan minuman manapun.',
        order: 4
      }
    ],
    relationData: {
      title: 'Diagram Cabang Paket Menu',
      type: 'tree',
      nodes: [
        {
          id: 'menu-root',
          label: 'PAKET MAKAN SIANG',
          type: 'root',
          children: [
            {
              id: 'pokok',
              label: 'MAKANAN POKOK (2)',
              type: 'category',
              children: [
                { id: 'p1', label: 'Nasi Putih', type: 'item' },
                { id: 'p2', label: 'Nasi Merah', type: 'item' }
              ]
            },
            {
              id: 'lauk',
              label: 'LAUK UTAMA (3)',
              type: 'category',
              children: [
                { id: 'l1', label: 'Ayam Panggang', type: 'item' },
                { id: 'l2', label: 'Ikan Bakar', type: 'item' },
                { id: 'l3', label: 'Tahu Tempe Bacem', type: 'item' }
              ]
            },
            {
              id: 'minum',
              label: 'MINUMAN (3)',
              type: 'category',
              children: [
                { id: 'm1', label: 'Jus Jeruk', type: 'item' },
                { id: 'm2', label: 'Air Mineral', type: 'item' },
                { id: 'm3', label: 'Teh Tawar', type: 'item' }
              ]
            }
          ]
        }
      ],
      notes: 'Pilihan antarkategori saling bebas dan tidak saling membatasi.'
    }
  },
  {
    caseId: 'CC-DEMO-04',
    title: 'Pembuatan Kode Akses Brankas Laboratorium',
    topic: 'Kaidah Pencacahan',
    subtopic: 'Aturan Pengisian Tempat dengan Angka Unik & Ganjil/Genap',
    difficulty: 'Tantangan',
    status: 'Active',
    usageCount: 15,
    text: 'Untuk mengamankan brankas penyimpanan alat optik laboratorium, pengelola membuat sistem kode akses 4 digit yang disusun dari angka-angka {1, 2, 3, 4, 5, 6, 7, 8}. Kode tersebut disyaratkan harus bernilai GANJIL dan TIDAK BOLEH memuat angka yang sama (semua digit berbeda). Berapa banyak kode akses brankas berbeda yang dapat dibuat?',
    options: [
      'A. 420 kode',
      'B. 840 kode',
      'C. 1.050 kode',
      'D. 1.680 kode',
      'E. 2.048 kode'
    ],
    answerKey: 'B (840 kode — Digit terakhir ganjil: {1,3,5,7} = 4 cara, digit 1 = 7 cara, digit 2 = 6 cara, digit 3 = 5 cara -> 7 × 6 × 5 × 4 = 840)',
    informationBlocks: [
      {
        id: 'ib-4-1',
        label: 'Himpunan Angka yang Tersedia',
        value: '{1, 2, 3, 4, 5, 6, 7, 8} (Total 8 Angka: 4 Ganjil & 4 Genap)',
        description: 'Kumpulan angka sumber yang dapat digunakan.',
        order: 1,
        type: 'CATEGORY',
        highlightText: 'angka-angka {1, 2, 3, 4, 5, 6, 7, 8}'
      },
      {
        id: 'ib-4-2',
        label: 'Format Panjang Kode',
        value: '4 Digit (Digit 1, Digit 2, Digit 3, Digit 4/Satuan)',
        description: 'Struktur kode akses keamanan 4 digit berurutan.',
        order: 2,
        type: 'SEQUENCE',
        highlightText: 'kode akses 4 digit'
      },
      {
        id: 'ib-4-3',
        label: 'Kondisi Sifat Bilangan',
        value: 'Harus Bilangan GANJIL (Digit satuan harus {1, 3, 5, 7})',
        description: 'Syarat paritas bilangan ditentukan oleh digit paling belakang.',
        order: 3,
        type: 'HIGHLIGHT',
        highlightText: 'harus bernilai GANJIL'
      },
      {
        id: 'ib-4-4',
        label: 'Kondisi Keunikan Angka',
        value: 'Digit berbeda / Tidak boleh berulang (Tanpa Pengulangan)',
        description: 'Setiap angka yang sudah terpakai tidak dapat dipilih kembali.',
        order: 4,
        type: 'HIGHLIGHT',
        highlightText: 'TIDAK BOLEH memuat angka yang sama'
      }
    ],
    explorationBlocks: [
      {
        id: 'eb-4-1',
        type: 'CONTEXT',
        title: 'Konteks Sistem Keamanan Brankas',
        content: 'Brankas laboratorium instrumen sains memerlukan kode PIN 4 digit untuk membuka kunci digital.',
        order: 1
      },
      {
        id: 'eb-4-2',
        type: 'OBJECTS',
        title: 'Struktur Slot Digit Bilangan',
        content: 'Ada 4 slot posisi: [Ribuan] [Ratusan] [Puluhan] [Satuan].',
        order: 2
      },
      {
        id: 'eb-4-3',
        type: 'CONDITIONS',
        title: 'Kondisi Penentu (Digit Terakhir)',
        content: 'Bilangan bernilai ganjil hanya jika digit satuan (slot terakhir) merupakan angka ganjil dari himpunan sumber ({1, 3, 5, 7}).',
        order: 3
      },
      {
        id: 'eb-4-4',
        type: 'CHOICES',
        title: 'Ketersediaan Angka untuk Slot Lainnya',
        content: 'Setelah 1 angka ganjil ditempatkan pada slot satuan, sisa angka yang tersedia berkurang 1 untuk slot-slot berikutnya karena angka tidak boleh berulang.',
        order: 4
      },
      {
        id: 'eb-4-5',
        type: 'STRUCTURE',
        title: 'Pemetaan Pengisian Kotak Slot',
        content: 'Urutan prioritas pengisian: Slot 4 (Satuan Ganjil) → Slot 1 (Ribuan) → Slot 2 (Ratusan) → Slot 3 (Puluhan).',
        order: 5
      }
    ],
    relationData: {
      title: 'Struktur Slot Digit Kode Akses',
      type: 'slots',
      nodes: [
        {
          id: 'slot-1',
          label: 'Slot 1: Ribuan (Sisa 7 angka)',
          type: 'item'
        },
        {
          id: 'slot-2',
          label: 'Slot 2: Ratusan (Sisa 6 angka)',
          type: 'item'
        },
        {
          id: 'slot-3',
          label: 'Slot 3: Puluhan (Sisa 5 angka)',
          type: 'item'
        },
        {
          id: 'slot-4',
          label: 'Slot 4: Satuan (Syarat Ganjil: 4 pilihan {1,3,5,7})',
          type: 'condition'
        }
      ],
      notes: 'Prioritas analisis dimulai dari slot yang memiliki batasan khusus (slot satuan ganjil).'
    }
  },
  {
    caseId: 'CC-DEMO-05',
    title: 'Rute Kunjungan Studi Lapangan Antarkota',
    topic: 'Kaidah Pencacahan',
    subtopic: 'Aturan Perkalian & Penjumlahan Jalur',
    difficulty: 'Sedang',
    status: 'Active',
    usageCount: 9,
    text: 'Rombongan studi lapangan SMA Nusantara akan melakukan perjalanan dari Kota A menuju Kota C dengan melewati Kota B. Dari Kota A ke Kota B terdapat 4 pilihan jalur jalan darat yang berbeda, sedangkan dari Kota B ke Kota C terdapat 3 pilihan jalur jalan darat yang berbeda. Jika saat perjalanan pulang rombongan TIDAK INGIN melalui jalur yang sama persis dengan jalur keberangkatan, berapa banyak variasi rute perjalanan pulang-pergi (PP) yang dapat dipilih?',
    options: [
      'A. 72 variasi rute',
      'B. 84 variasi rute',
      'C. 96 variasi rute',
      'D. 132 variasi rute',
      'E. 144 variasi rute'
    ],
    answerKey: 'D (132 variasi rute — Rute pergi = 4 × 3 = 12 cara; Total PP bebas = 12 × 12 = 144; Rute pulang tidak boleh sama persis: 12 × 11 = 132 cara)',
    informationBlocks: [
      {
        id: 'ib-5-1',
        label: 'Kota Persinggahan & Titik Rute',
        value: 'Kota A → Kota B → Kota C (Perjalanan Pulang Pergi: A ke C lalu kembali ke A)',
        description: 'Urutan rute perjalanan antarkota berantai.',
        order: 1,
        type: 'SEQUENCE',
        highlightText: 'dari Kota A menuju Kota C dengan melewati Kota B'
      },
      {
        id: 'ib-5-2',
        label: 'Ketersediaan Jalur Antarkota',
        value: 'A ke B: 4 Jalur | B ke C: 3 Jalur',
        description: 'Jumlah opsi rute fisik penghubung antarkota.',
        order: 2,
        type: 'CATEGORY',
        highlightText: 'Dari Kota A ke Kota B terdapat 4 pilihan jalur jalan darat yang berbeda, sedangkan dari Kota B ke Kota C terdapat 3 pilihan jalur jalan darat yang berbeda'
      },
      {
        id: 'ib-5-3',
        label: 'Arah Perjalanan',
        value: 'Perjalanan Dua Arah (Keberangkatan A→B→C dan Kepulangan C→B→A)',
        description: 'Rombongan melakukan perjalanan pulang-pergi lengkap.',
        order: 3,
        type: 'REVEAL',
        highlightText: 'perjalanan pulang-pergi (PP)'
      },
      {
        id: 'ib-5-4',
        label: 'Kondisi Pembatas Jalur Kepulangan',
        value: 'Tidak boleh menggunakan rute yang sama persis dengan rute keberangkatan.',
        description: 'Kombinasi jalur pulang harus berbeda dengan kombinasi jalur pergi.',
        order: 4,
        type: 'HIGHLIGHT',
        highlightText: 'TIDAK INGIN melalui jalur yang sama persis dengan jalur keberangkatan'
      }
    ],
    explorationBlocks: [
      {
        id: 'eb-5-1',
        type: 'CONTEXT',
        title: 'Konteks Kegiatan Ekspedisi',
        content: 'Rombongan sekolah merencanakan rute efisien untuk studi lapangan geografi yang menghubungkan 3 kota bertahap.',
        order: 1
      },
      {
        id: 'eb-5-2',
        type: 'OBJECTS',
        title: 'Segmen Perjalanan',
        content: 'Perjalanan terbagi menjadi 4 segmen tahap: (1) Pergi A→B, (2) Pergi B→C, (3) Pulang C→B, (4) Pulang B→A.',
        order: 2
      },
      {
        id: 'eb-5-3',
        type: 'CHOICES',
        title: 'Kapasitas Jalur Keberangkatan',
        content: 'Untuk fase berangkat: Ada 4 opsi jalur dari A ke B dan 3 opsi jalur dari B ke C.',
        order: 3
      },
      {
        id: 'eb-5-4',
        type: 'CONDITIONS',
        title: 'Syarat Jalur Kepulangan',
        content: 'Rute kepulangan tidak boleh identik dengan satu rangkaian rute pergi yang telah dilewati.',
        order: 4
      },
      {
        id: 'eb-5-5',
        type: 'STRUCTURE',
        title: 'Alur Graf Perjalanan',
        content: 'Titik A ⇋ [4 Jalur] ⇋ Titik B ⇋ [3 Jalur] ⇋ Titik C.',
        order: 5
      }
    ],
    relationData: {
      title: 'Peta Topologi Jalur Rute Perjalanan',
      type: 'sequence',
      nodes: [
        {
          id: 'city-a',
          label: 'KOTA A (Titik Awal & Akhir)',
          type: 'root',
          children: [
            {
              id: 'path-ab',
              label: '4 Jalur Penghubung (J1, J2, J3, J4)',
              type: 'category'
            }
          ]
        },
        {
          id: 'city-b',
          label: 'KOTA B (Titik Transit)',
          type: 'category',
          children: [
            {
              id: 'path-bc',
              label: '3 Jalur Penghubung (R1, R2, R3)',
              type: 'category'
            }
          ]
        },
        {
          id: 'city-c',
          label: 'KOTA C (Titik Tujuan Studi)',
          type: 'item'
        }
      ],
      notes: 'Analisis dilakukan per segmen perjalanan pergi dan segmen kepulangan.'
    }
  }
];
