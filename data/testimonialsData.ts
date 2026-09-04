export type Testimonial = {
  name: string;
  rating: number;
  quote: string;
};

// Real Google reviews, transcribed verbatim (typos included) so the
// text matches what's actually publicly checkable. Two reviews from
// the source screenshot are deliberately left out: one from Melih
// Çırpar (Apex's own co-founder — not an independent customer voice)
// and one from Oktay, whose quote was visibly truncated with "…" and
// so isn't fully known.
export const testimonialsData: Testimonial[] = [
  {
    name: "Ali Kemal Pala",
    rating: 5,
    quote:
      "Motosikleti tutku haline getirmişlerin evi... bu tutkuya dahil olmak istiyorsaniz kesinlikle yolunuz Apex Akademi ye dusmeli.",
  },
  {
    name: "Özgür Güner",
    rating: 5,
    quote:
      "Motosiklet eğitimi adına aldığım en profesyonel eğitim di. Kendinizi geliştirmek istiyorsanız kesinlikle doğru adres..Ender ve Tolga hocama çok teşekkür ediyorum.....",
  },
  {
    name: "Evren Kılıç",
    rating: 5,
    quote:
      "Motor sevdalısı profesyonel bir ekip.Bilgi ve tecrübeleriyle bana cok şey kattılar.",
  },
  {
    name: "Ulaş Özkul / Maypls Plastik",
    rating: 5,
    quote:
      "Motosiklet ileri ve güvenli sürüş eğitimi için uzun süre araştırma yaptım. En sonunda Apex Akademi'de karar kıldım. Ender Akar ve Tolga Özemrak hocalarıma gösterdikleri ilgi alaka ve samimiyet için çok teşekkür ederim.",
  },
  {
    name: "Fatih Topak",
    rating: 5,
    quote: "İzmirli motosiklet sevdalısı dostlarımıza hayırlı olsun.",
  },
  {
    name: "Süleyman Cilasın",
    rating: 5,
    quote: "Sadece eğitim değil mutlu bir arkadaş ve aile ortamı. Kaçırmayın",
  },
];
