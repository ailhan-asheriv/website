import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { SUPPORT_HERO_IMAGES } from "../../../lib/imagery";

const content = {
  en: {
    title: "Asset Intelligence",
    tagline: "Component-level health scoring, degradation modelling, and remaining useful life estimation.",
    intro: "Continuous health monitoring, anomaly detection, and remaining useful life estimation for vessel machinery and critical systems.",
    methodology:
      "On public data you get peer position and fleet priority. The calendar maintenance window opens with last major engine overhaul date and annual operating hours. Connect your own data and the window becomes specific to that ship.",
    bodyCards: [
      {
        title: "Health Scoring",
        desc: "Component-to-vessel health scoring derived from sensor data, alarm history, and maintenance records. Updated as new data arrives. Live onboard sensor connections are set up per pilot.",
      },
      {
        title: "Anomaly Detection",
        desc: "AI ensemble combining LSTM autoencoder reconstruction error with Isolation Forest scoring. Catches both gradual degradation and sudden deviations, including on vessels with limited failure history.",
      },
      {
        title: "Calendar maintenance window",
        desc: "Opens with last major engine overhaul date and annual operating hours, not from AIS or build year alone. Public data gives peer position and fleet priority; with your own operating data the window becomes specific to that ship.",
      },
      {
        title: "Sensor Integration (planned)",
        desc: "Planned connectors for Modbus, OPC-UA, NMEA, and MQTT, built per pilot. Intended to read from existing onboard monitoring systems, with no hardware replacement.",
      },
    ],
    useCasesTitle: "Typical Applications",
    useCases: [
      "Main engine predictive maintenance scheduling",
      "Auxiliary machinery health monitoring",
      "Propulsion system degradation detection",
      "Structural monitoring and fatigue estimation",
    ],
  },
  tr: {
    title: "Varlık Zekası",
    tagline:
      "Komponent seviyesinde sağlık skorlaması, bozunma modellemesi ve kalan faydalı ömür tahmini.",
    intro:
      "Gemi makineleri ve kritik sistemler için sürekli sağlık izleme, anomali tespiti ve kalan faydalı ömür tahmini.",
    methodology:
      "Kamuya açık veriyle akran konumu ve filo önceliği verilir. Takvim bakım penceresi son büyük makine overhaul tarihi ve yıllık çalışma saatiyle açılır. Kendi verinizle pencere o gemiye özgü hale gelir.",
    bodyCards: [
      {
        title: "Sağlık Skorlaması",
        desc: "Sensör verilerinden, alarm geçmişinden ve bakım kayıtlarından türetilen komponentten gemiye sağlık skorlaması. Yeni veriler geldikçe güncellenir. Canlı gemi içi sensör bağlantıları pilot bazında kurulur.",
      },
      {
        title: "Anomali Tespiti",
        desc: "LSTM otokodlayıcı yeniden yapılandırma hatası ile Isolation Forest skorlamasını birleştiren AI topluluğu. Hem kademeli bozunmayı hem ani sapmaları yakalar.",
      },
      {
        title: "Takvim bakım penceresi",
        desc: "Son büyük makine overhaul tarihi ve yıllık çalışma saatiyle açılır, yalnız AIS veya inşa yılından üretilmez. Kamuya açık veri akran konumu ve filo önceliği verir; kendi işletme verinizle pencere o gemiye özgü hale gelir.",
      },
      {
        title: "Sensör Entegrasyonu (planlanan)",
        desc: "Modbus, OPC-UA, NMEA ve MQTT için planlanan bağlayıcılar, pilot bazında kurulur. Mevcut bordaki izleme sistemlerinden veri okumak üzere tasarlanıyor, donanım değişikliği olmadan.",
      },
    ],
    useCasesTitle: "Tipik Uygulamalar",
    useCases: [
      "Ana makine kestirimci bakım planlaması",
      "Yardımcı makine sağlık izleme",
      "İtki sistemi bozunma tespiti",
      "Yapısal izleme ve yorulma tahmini",
    ],
  },
} as const;

export default async function MaintenanceIntelligencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = content[locale as keyof typeof content] ?? content.en;

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-[#0A0F1E] text-white">
        <section
          className="relative border-b border-white/10 pt-32 pb-20 sm:pt-40"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(10,15,30,0.82), rgba(10,15,30,0.82)), url(${SUPPORT_HERO_IMAGES.maintenance})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
            <h1 className="font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">{c.title}</h1>
            <p className="mt-4 max-w-3xl text-lg text-[#CBD5E1]">{c.tagline}</p>
          </div>
        </section>

        <section className="bg-[#F7F9FA] px-6 py-16 text-[#3D4852] sm:px-10 lg:px-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-lg leading-relaxed">{c.intro}</p>
            <p className="mt-6 rounded-lg border-l-4 border-[#00D4FF] bg-white px-5 py-4 text-sm font-semibold text-[#1C3D5A]">
              {c.methodology}
            </p>
          </div>
        </section>

        <section className="bg-[#0A0F1E] px-6 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {c.bodyCards.map((card, idx) => (
                <div key={card.title} className={`rounded-xl border border-white/10 p-6 ${idx % 2 === 0 ? "bg-[#0D1627]" : "bg-[#1C3D5A]/35"}`}>
                  <div className="mb-4 h-2 w-10 rounded-full bg-[#00D4FF]" />
                  <h3 className="text-lg font-semibold text-white mb-3">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F7F9FA] px-6 py-16 text-[#3D4852] sm:px-10 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-sans text-2xl font-bold text-[#0A0F1E] mb-6 text-center">{c.useCasesTitle}</h2>
            <ul className="space-y-3">
              {c.useCases.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#3D4852]">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#00D4FF]" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
