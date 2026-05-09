import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Paintbrush,
  Home,
  Sparkles,
  Building2,
  Hammer,
  Ruler,
  MapPin,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

export default function Page() {
  return (
<main className="relative w-full min-h-screen overflow-x-hidden bg-white text-white">
      {/* ARKA PLAN GÖRSEL */}
      <div className="fixed inset-0 z-0">
        <img
          src="/gorsel.jpg"
          alt="Kuşadası Albak Dizayn Yapı"
          className="w-full h-full object-cover object-center md:object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17130f] via-[#17130f]/90 to-[#17130f]/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#17130f]/10 via-transparent to-[#17130f]" />
      </div>

      <section className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-14 pb-32">
        {/* ÜST BAR */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.35em] text-amber-400 font-bold">
              ALBAK DİZAYN YAPI
            </p>
            <p className="text-sm text-white/60 mt-1">
              Kuşadası Tadilat & Dekorasyon
            </p>
          </div>

          <a
            href="tel:+905330435488"
            className="hidden md:flex items-center gap-2 bg-white text-[#17130f] px-5 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition"
          >
            <Phone className="w-4 h-4" />
            0533 043 54 88
          </a>
        </div>

        {/* HERO */}
        <div className="grid md:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span className="text-xs md:text-sm font-semibold text-white/85">
                Kuşadası ve çevresinde profesyonel uygulama
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
              Mekânınızı
              <span className="block text-amber-400">
                Baştan Tasarlayalım
              </span>
            </h1>

            <p className="mt-6 text-base md:text-xl text-white/75 leading-relaxed max-w-2xl">
              Albak Dizayn Yapı; ev, villa, ofis ve iş yerleri için tadilat,
              dekorasyon, boya, yenileme ve yapı uygulamalarında modern,
              temiz ve güvenilir çözümler sunar.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/905330435488?text=Merhaba%20Albak%20Dizayn%20Yap%C4%B1,%20tadilat%20ve%20dekorasyon%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-7 py-4 rounded-2xl font-bold shadow-2xl hover:scale-[1.02] transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp’tan Teklif Al
              </a>

              <a
                href="tel:+905330435488"
                className="flex items-center justify-center gap-3 bg-white text-[#17130f] px-7 py-4 rounded-2xl font-bold shadow-2xl hover:scale-[1.02] transition"
              >
                <Phone className="w-5 h-5" />
                Hemen Ara
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">
              <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md p-4">
                <p className="text-2xl font-black text-amber-400">01</p>
                <p className="text-xs text-white/70 mt-1">Keşif</p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md p-4">
                <p className="text-2xl font-black text-amber-400">02</p>
                <p className="text-xs text-white/70 mt-1">Planlama</p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md p-4">
                <p className="text-2xl font-black text-amber-400">03</p>
                <p className="text-xs text-white/70 mt-1">Uygulama</p>
              </div>
            </div>
          </div>

          {/* SAĞ PANEL */}
          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 blur-3xl rounded-full" />

            <div className="relative bg-white/12 border border-white/15 backdrop-blur-xl rounded-[34px] p-5 md:p-6 shadow-2xl">
              <div className="rounded-[26px] overflow-hidden border border-white/10 bg-black/40">
                <img
                  src="/gorsel.jpg"
                  alt="Albak Dizayn Yapı uygulama"
                  className="w-full h-[320px] md:h-[460px] object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-[#17130f]/80 rounded-2xl p-4 border border-white/10">
                  <Hammer className="w-5 h-5 text-amber-400 mb-2" />
                  <p className="font-bold">Tadilat</p>
                  <p className="text-xs text-white/60 mt-1">
                    Planlı ve temiz işçilik
                  </p>
                </div>

                <div className="bg-[#17130f]/80 rounded-2xl p-4 border border-white/10">
                  <Paintbrush className="w-5 h-5 text-amber-400 mb-2" />
                  <p className="font-bold">Dekorasyon</p>
                  <p className="text-xs text-white/60 mt-1">
                    Modern alan tasarımı
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HİZMET KARTLARI */}
        <div className="grid md:grid-cols-4 gap-4 mt-14">
          {[
            {
              icon: <Home className="w-6 h-6" />,
              title: "Ev & Villa",
              desc: "Yaşam alanları için yenileme ve dekorasyon.",
            },
            {
              icon: <Building2 className="w-6 h-6" />,
              title: "Ofis & İş Yeri",
              desc: "Kurumsal alanlar için işlevsel çözümler.",
            },
            {
              icon: <Ruler className="w-6 h-6" />,
              title: "Ölçü & Plan",
              desc: "İşe uygun keşif ve doğru uygulama planı.",
            },
            {
              icon: <ShieldCheck className="w-6 h-6" />,
              title: "Temiz İşçilik",
              desc: "Düzenli, sağlam ve özenli uygulama.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-white text-[#17130f] rounded-[28px] p-6 shadow-2xl hover:-translate-y-1 transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-white transition">
                {item.icon}
              </div>

              <h3 className="font-black text-lg">{item.title}</h3>

              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* SLAYT GÖRSEL ALANI */}
        <div className="mt-14 w-full max-w-5xl mx-auto">
          <div className="mb-5 text-center">
            <p className="text-xs tracking-[0.35em] text-amber-400 font-bold">
              ÇALIŞMALAR
            </p>
            <h2 className="text-3xl md:text-5xl font-black mt-2">
              Uygulama Görselleri
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-[34px] shadow-2xl border border-white/15 bg-black h-[240px] md:h-[500px]">
            {[1, 2, 3, 4,].map((numara) => (
              <img
                key={numara}
                src={`/slayt${numara}.jpg`}
                alt={`Albak Dizayn Yapı çalışma görseli ${numara}`}
                className={`fade-slide fade-slide-${numara}`}
              />
            ))}
          </div>
        </div>

        {/* ALT CTA */}
        <div className="mt-14 grid md:grid-cols-[1fr_0.8fr] gap-6 items-stretch">
          <div className="bg-amber-400 text-[#17130f] rounded-[32px] p-7 md:p-10 shadow-2xl">
            <Sparkles className="w-8 h-8 mb-4" />

            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Eviniz veya iş yeriniz için yeni bir görünüm zamanı.
            </h2>

            <p className="mt-4 text-[#17130f]/75 leading-relaxed">
              Tadilat, dekorasyon, boya ve yapı işleri için Albak Dizayn Yapı ile
              iletişime geçerek projenize uygun teklif alabilirsiniz.
            </p>
          </div>

          <div className="bg-white rounded-[32px] p-6 md:p-8 text-[#17130f] shadow-2xl">
            <div className="space-y-3">
              <a
                href="tel:+905330435488"
                className="w-full flex items-center justify-center gap-3 bg-[#17130f] text-white py-4 rounded-2xl font-bold hover:opacity-90 transition"
              >
                <Phone className="w-5 h-5" />
                0533 043 54 88
              </a>

              <a
                href="https://wa.me/905330435488?text=Merhaba%20Albak%20Dizayn%20Yap%C4%B1,%20tadilat%20ve%20dekorasyon%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl font-bold hover:scale-[1.01] transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp’tan Yaz
              </a>

              <a
                href="https://www.instagram.com/albak_dizayn?igsh=MXBwenc1M2NwbmYyeA%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white py-4 rounded-2xl font-bold hover:scale-[1.01] transition"
              >
                <FaInstagram className="w-5 h-5" />
                Instagram’da İncele
              </a>
            </div>

            <div className="mt-5 space-y-3">
              {[
                "Kuşadası ve çevresinde hizmet",
                "Ev, villa, ofis ve iş yeri uygulamaları",
                "Tadilat, dekorasyon ve yapı çözümleri",
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-[1px]" />
                  <p className="text-sm text-gray-700 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* YÜZEN BUTONLAR */}
      <div className="fixed right-3 bottom-4 z-50 flex flex-col gap-3">
        <a
          href="tel:+905330435488"
          className="flex items-center gap-2 bg-white text-[#17130f] px-3 py-2 rounded-full shadow-2xl hover:scale-105 transition"
        >
          <span className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center">
            <Phone className="w-4 h-4" />
          </span>

          <span className="font-bold text-xs md:text-sm whitespace-nowrap">
            Hemen Ara
          </span>
        </a>

        <a
          href="https://wa.me/905330435488?text=Merhaba%20Albak%20Dizayn%20Yap%C4%B1,%20tadilat%20ve%20dekorasyon%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-[#25D366] text-white px-3 py-2 rounded-full shadow-2xl hover:scale-105 transition"
        >
          <span className="w-8 h-8 rounded-full bg-white text-[#25D366] flex items-center justify-center">
            <MessageCircle className="w-4 h-4" />
          </span>

          <span className="font-bold text-xs md:text-sm whitespace-nowrap">
            Hemen Yaz
          </span>
        </a>
      </div>
    </main>
  );
}