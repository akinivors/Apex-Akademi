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
    imagePath: "/images/placeholder.jpg",
  },
  {
    id: "egitim-kapali-alan-hakimiyet",
    title: "Kapalı Alan Hakimiyet",
    type: "egitim",
    description: "Düşük hızda kontrolün dili ve acil durum refleksleri.",
    features: ["Acil frenleme", "Bakış yönetimi", "Dar alan manevrası"],
    imagePath: "/images/placeholder.jpg",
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
    imagePath: "/images/placeholder.jpg",
  },
  {
    id: "tur-izmir-marmaris",
    title: "İzmir - Marmaris Turu",
    type: "tur",
    description:
      "Thanos Otel konaklamalı, eğitmen eşliğinde grup sürüşü.",
    features: [
      "Sınırlı Kontenjan",
      "Yol içi geri bildirim",
      "Keyifli rota",
    ],
    imagePath: "/images/placeholder.jpg",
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
    imagePath: "/images/placeholder.jpg",
  },
];
