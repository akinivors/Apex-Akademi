import type { Course } from "@/types";

export const courses: Course[] = [
  {
    id: "egitim-temel-surus",
    title: "Sıfırdan 100'e Temel Sürüş",
    type: "egitim",
    description: "Motosiklete yeni başlayanlar için güvenli başlangıç.",
    features: [
      "Denge kontrolü",
      "Gaz-debriyaj uyumu",
      "Düşük hız manevraları",
    ],
    imagePath: "/images/kurs-temel-surus.jpg",
    badge: "En Çok Tercih Edilen",
  },
  {
    id: "egitim-kapali-alan-hakimiyet",
    title: "Kapalı Alan Hakimiyet",
    type: "egitim",
    description: "Düşük hızda kontrolün dili ve acil durum refleksleri.",
    features: ["Acil frenleme", "Bakış yönetimi", "Dar alan manevrası"],
    imagePath: "/images/kurs-kapali-alan.jpg",
  },
  {
    id: "egitim-gercek-yol-ileri-surus",
    title: "Gerçek Yol İleri Sürüş",
    type: "egitim",
    description: "Trafik koşullarında risk okuma ve viraj teknikleri.",
    features: [
      "Viraj çizgisi",
      "Limit noktası hedefleme",
      "Güvenli sollama",
    ],
    imagePath: "/images/kurs-ileri-surus.jpg",
    badge: "İleri Seviye",
  },
  {
    id: "egitim-birebir-ozel",
    title: "Birebir Özel Eğitim",
    type: "egitim",
    description: "Tüm odağın sende olduğu, kişiye özel sürüş eğitimi.",
    features: [
      "Sürüş alışkanlığı analizi",
      "Bire bir anlık geri bildirim",
      "Adım adım gelişim takibi",
    ],
    imagePath: "/images/kurs-birebir.jpg",
    badge: "Kişiye Özel",
  },
  {
    id: "tur-izmir-marmaris",
    title: "İzmir - Marmaris Turu",
    type: "tur",
    description:
      "Thanos Otel konaklamalı, eğitmen eşliğinde grup sürüşü.",
    features: [
      "2 Günlük Rota",
      "Yol içi geri bildirim",
      "Keyifli rota",
    ],
    imagePath: "/images/tur-marmaris.jpg",
    badge: "2 Gün 1 Gece",
  },
  {
    id: "tur-suuctu-selalesi",
    title: "Suuçtu Şelalesi Gezisi",
    type: "tur",
    description: "Günübirlik doğa harikası sürüş rotası.",
    features: [
      "Birlikte keşif",
      "Kahve & yemek molası",
      "Pratik sürüş analizi",
    ],
    imagePath: "/images/tur-suuctu.jpg",
    badge: "Popüler",
  },
  {
    id: "tur-bodrum",
    title: "Bodrum Turu",
    type: "tur",
    description: "Grup halinde, düzenli ve keyifli bir rotada sürüş keyfi.",
    features: ["Grup sürüşü", "Planlı rota", "Günübirlik Tur"],
    imagePath: "/images/tur-bodrum.jpg",
  },
  {
    id: "tur-datca",
    title: "Datça Turu",
    type: "tur",
    description: "Bol virajlı yollarda keyifli ve sohbetli bir grup sürüşü.",
    features: ["Bol virajlı rota", "Grup sohbeti", "Kıyı Rotası"],
    imagePath: "/images/tur-datca.jpg",
  },
];
