import type { Metadata } from "next";
import Link from "next/link";

import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Apex Akademi",
  description:
    "Apex Akademi kişisel verilerin korunması kanunu (KVKK) aydınlatma metni.",
  alternates: {
    canonical: "/kvkk",
  },
};

export default function KvkkPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/" className="text-sm font-semibold text-accent hover:underline">
        ← Ana Sayfaya Dön
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold text-dark sm:text-4xl">
        KVKK Aydınlatma Metni
      </h1>
      <p className="mt-2 text-sm text-dark/50">Son güncelleme: 4 Eylül 2026</p>

      <div className="mt-8 flex flex-col gap-6 text-dark/80">
        <section>
          <h2 className="text-lg font-bold text-dark">1. Veri Sorumlusu</h2>
          <p className="mt-2">
            İşbu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması
            Kanunu (&quot;KVKK&quot;) uyarınca, veri sorumlusu sıfatıyla Apex
            Akademi (&quot;Apex Akademi&quot; veya &quot;biz&quot;) tarafından,
            internet sitemizdeki iletişim formunu dolduran veya
            WhatsApp&apos;a yönlendiren butonları kullanan ziyaretçileri
            bilgilendirmek amacıyla hazırlanmıştır.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">
            2. İşlenen Kişisel Veriler
          </h2>
          <p className="mt-2">
            İletişim formunu doldurduğunuzda; ad soyad, telefon numarası,
            ilgilendiğiniz eğitim/tur programı ve tarafımıza ilettiğiniz
            mesaj içeriği işlenmektedir. Ayrıca, hangi eğitim veya tur
            programlarımızın ziyaretçilerimiz tarafından daha çok tercih
            edildiğini anlayabilmek için; sitemizdeki WhatsApp yönlendirme
            butonlarına yapılan tıklamalar, ad veya telefon numarası gibi
            kimliğinizi belirleyici herhangi bir bilgi içermeksizin, yalnızca
            hangi program kartından tıklandığı bilgisiyle kaydedilebilir.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">
            3. Kişisel Verilerin İşlenme Amacı ve Hukuki Sebebi
          </h2>
          <p className="mt-2">
            Paylaştığınız kişisel veriler; talebinizin değerlendirilmesi,
            tarafınızla iletişime geçilmesi, eğitim/tur programlarımız
            hakkında bilgi verilmesi ve hangi programların ziyaretçilerimiz
            tarafından daha çok tercih edildiğinin analiz edilerek hizmet
            kalitemizin geliştirilmesi amacıyla, KVKK&apos;nın 5. maddesinde
            belirtilen &quot;ilgili kişinin açık rızasının bulunması&quot;
            hukuki sebebine dayanarak işlenmektedir.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">
            4. Kişisel Verilerin Toplanma Yöntemi
          </h2>
          <p className="mt-2">
            Kişisel verileriniz; internet sitemizde yer alan iletişim
            formunu doldurmanız veya sitemizdeki WhatsApp yönlendirme
            butonlarını kullanmanız suretiyle elektronik ortamda
            toplanmaktadır.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">
            5. Kişisel Verilerin Saklanma Süresi
          </h2>
          <p className="mt-2">
            Kişisel verileriniz, talebinizin değerlendirilmesi ve
            sonuçlandırılması için gerekli olan süre boyunca ve ilgili
            mevzuatta öngörülen zamanaşımı süreleri saklı kalmak kaydıyla
            makul bir süre için saklanır, bu sürelerin sonunda silinir, yok
            edilir veya anonim hale getirilir.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">
            6. KVKK Kapsamındaki Haklarınız
          </h2>
          <p className="mt-2">
            KVKK&apos;nın 11. maddesi uyarınca; kişisel verinizin işlenip
            işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme,
            işlenme amacını ve amacına uygun kullanılıp kullanılmadığını
            öğrenme, yurt içinde/yurt dışında aktarıldığı üçüncü kişileri
            bilme, eksik/yanlış işlenmişse düzeltilmesini isteme, KVKK&apos;nın
            7. maddesinde öngörülen şartlar çerçevesinde silinmesini/yok
            edilmesini isteme ve bu işlemlerin aktarıldığı üçüncü kişilere
            bildirilmesini isteme haklarına sahipsiniz.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-dark">7. İletişim</h2>
          <p className="mt-2">
            Haklarınızı kullanmak veya sorularınız için bizimle{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-accent hover:underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            adresinden iletişime geçebilirsiniz.
          </p>
        </section>
      </div>
    </div>
  );
}
