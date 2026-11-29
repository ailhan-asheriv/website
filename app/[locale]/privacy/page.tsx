import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Link } from "../../../lib/routing";

const content = {
  en: {
    title: "Privacy Policy",
    subtitle: "Website privacy policy",
    lastUpdated: "Last updated: November 2026",
    servicesCoveredTitle: "Services Covered",
    servicesCoveredBody:
      "This Privacy Policy applies to all services provided by A'SHERIV Intelligent Marine Technologies Ltd., including AshMOP (Maritime Operations Platform), AshFI (Fleet Intelligence), and AshSIM (Ship Information Modelling).",
    note:
      "This policy covers the asheriv.com marketing website, contact forms, cold B2B outreach related to EU MRV vessel analysis, and general site analytics, as well as high-level processing principles for the Asheriv platform services.",
    sections: [
      {
        heading: "1. Who we are",
        body: "A'SHERIV Intelligent Marine Technologies Ltd. (\"A'SHERIV\", \"we\", \"us\") is the data controller for personal data collected through this website. Contact: info@asheriv.com.",
      },
      {
        heading: "2. What personal data we hold",
        body: "For website forms and outreach we may hold: your name, work email address, job role/title, company name, optional phone number, and fleet size. When you submit a demo form we also store the consent timestamp and IP address as proof of agreement. We do not sell personal data.",
      },
      {
        heading: "3. Where company and vessel context comes from",
        body: "Vessel performance context used in outreach (company DoC name, vessel name/IMO, intensity indicators) is derived from the publicly available EU MRV publication (THETIS-MRV). It is not private voyage telemetry. Personal contact details are not taken from THETIS-MRV.",
      },
      {
        heading: "4. How we use the data",
        body: "We use this information to offer a vessel-specific analysis demo, respond to inquiries, improve the website, and understand aggregate interest in our products. Cold outreach is limited to business contacts relevant to documented vessel operators.",
      },
      {
        heading: "5. Legal basis (GDPR)",
        body: "B2B outreach and related CRM records are processed under legitimate interests (GDPR Art. 6(1)(f)) in offering maritime analytics to vessel operators whose ships appear in public EU MRV data. When you tick the demo-request consent box, that submission is also processed on the basis of your consent for storing those details and contacting you about the analysis.",
      },
      {
        heading: "6. Retention",
        body: "Contact and outreach records are typically retained for up to three years from last contact, or until you request deletion or unsubscribe, unless a longer period is required by law.",
      },
      {
        heading: "7. Your rights",
        body: "You may request access, correction, deletion, or object to processing (including opting out of outreach). Use the unsubscribe link in our emails for one-click removal, or contact info@asheriv.com. UK residents may also complain to the ICO at ico.org.uk.",
      },
      {
        heading: "8. Cookies and analytics",
        body: "This website uses essential cookies where needed for basic functionality. We do not currently run third-party advertising or analytics cookies on asheriv.com. See our Cookie Policy for details.",
        linkHref: "/cookies",
        linkLabel: "Cookie Policy",
      },
      {
        heading: "9. Product data",
        body: "If you are a user of AshMOP, ASHFI, or AshSIM, service-specific privacy terms may apply to vessel analysis data, account information, BIM and operational records, and fleet data processed inside those services. Contact info@asheriv.com or refer to your product agreement for details.",
        linkHref: "/ashfi",
        linkLabel: "AshFI product page",
      },
      {
        heading: "10. Changes",
        body: "We may update this website Privacy Policy from time to time. Material changes will be posted on this page with an updated date.",
      },
    ],
  },
  tr: {
    title: "Gizlilik Politikasi",
    subtitle: "Web sitesi gizlilik politikasi",
    lastUpdated: "Son guncelleme: Kasim 2026",
    servicesCoveredTitle: "Kapsanan Hizmetler",
    servicesCoveredBody:
      "Bu Gizlilik Politikasi, A'SHERIV Intelligent Marine Technologies Ltd. tarafindan sunulan tum hizmetler icin gecerlidir: AshMOP (Maritime Operations Platform), AshFI (Fleet Intelligence) ve AshSIM (Ship Information Modelling).",
    note:
      "Bu politika asheriv.com pazarlama web sitesini, iletisim formlarini, AB MRV gemi analizine iliskin B2B soguk cikis iletisimini ve genel site analitigini kapsar; ayrica Asheriv platform hizmetlerine iliskin yuksek seviyeli veri isleme ilkelerini aciklar.",
    sections: [
      {
        heading: "1. Biz kimiz",
        body: "A'SHERIV Intelligent Marine Technologies Ltd. (\"A'SHERIV\", \"biz\"), bu web sitesi uzerinden toplanan kisisel veriler icin veri sorumlusudur. Iletisim: info@asheriv.com.",
      },
      {
        heading: "2. Hangi kisisel verileri tutuyoruz",
        body: "Web formlari ve cikis iletisimi icin: ad, is e-postasi, rol/unvan, sirket adi, istege bagli telefon ve filo buyuklugu tutulabilir. Demo formu gonderildiginde onay zaman damgasi ve IP adresi riza kaniti olarak saklanir. Kisisel verileri satmiyoruz.",
      },
      {
        heading: "3. Sirket ve gemi baglami nereden geliyor",
        body: "Cikis iletisiminde kullanilan gemi performans baglami (DoC sirket adi, gemi adi/IMO, yogunluk gostergeleri) kamuya acik AB MRV yayinindan (THETIS-MRV) turetilir; ozel sefer telemetrisi degildir. Kisisel iletisim bilgileri THETIS-MRV'den alinmaz.",
      },
      {
        heading: "4. Verileri nasil kullaniriz",
        body: "Gemiye ozel analiz demosu sunmak, sorulara yanit vermek, siteyi iyilestirmek ve urunlerimize yonelik toplu ilgiyi anlamak icin kullaniriz. Soguk cikis, kamuya acik MRV'de yer alan isletmecilerle sinirlidir.",
      },
      {
        heading: "5. Hukuki dayanak (KVKK/GDPR)",
        body: "B2B cikis ve CRM kayitlari, kamuya acik AB MRV verisinde yer alan gemilerin isletmecilerine denizcilik analitigi sunma konusundaki mesru menfaat (GDPR md. 6(1)(f)) kapsaminda islenir. Demo formu onay kutusu isaretlendiginde, bu gonderim ayni zamanda rizaniza dayanarak islenir.",
      },
      {
        heading: "6. Saklama suresi",
        body: "Iletisim ve cikis kayitlari, yasalar daha uzun sure gerektirmedikce, son iletisimden itibaren tipik olarak uc yil veya silme/liste disi kalma talebine kadar saklanir.",
      },
      {
        heading: "7. Haklariniz",
        body: "Erisim, duzeltme, silme talep edebilir veya islemeye (cikis dahil) itiraz edebilirsiniz. Tek tikla cikmak icin e-postadaki baglantiyi kullanin veya info@asheriv.com adresine yazin. Birlesik Krallik sakinleri ico.org.uk uzerinden ICO'ya basvurabilir.",
      },
      {
        heading: "8. Cerezler ve analitik",
        body: "Bu web sitesi temel islevsellik icin gerekli cerezleri kullanir. asheriv.com uzerinde su anda ucuncu taraf reklam veya analitik cerezleri calistirmiyoruz. Ayrintilar icin Cerez Politikamiza bakin.",
        linkHref: "/cookies",
        linkLabel: "Cerez Politikasi",
      },
      {
        heading: "9. Urun verileri",
        body: "AshMOP, ASHFI veya AshSIM kullanicisiysaniz, gemi analiz verileri, hesap bilgileri, BIM ve operasyonel kayitlar ile filo verileri icin hizmete ozel gizlilik kosullari gecerli olabilir. Ayrintilar icin info@asheriv.com adresine yazin veya urun sozlesmenize bakin.",
        linkHref: "/ashfi",
        linkLabel: "AshFI urun sayfasi",
      },
      {
        heading: "10. Degisiklikler",
        body: "Bu web sitesi Gizlilik Politikasini zaman zaman guncelleyebiliriz. Onemli degisiklikler guncellenmis tarihle bu sayfada yayinlanacaktir.",
      },
    ],
  },
} as const;

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = content[locale as keyof typeof content] ?? content.en;

  return (
    <>
      <Navigation />
      <main id="main-content" className="pt-32 pb-12 min-h-screen bg-[#0A0F1E]">
        <div className="container-width section-padding">
          <div className="max-w-4xl">
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
              {c.title}
            </h1>
            <p className="text-sm text-[#00D4FF] mb-2">{c.subtitle}</p>
            <p className="text-sm text-[#CBD5E1] mb-6">{c.lastUpdated}</p>
            <section className="mb-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold text-white">{c.servicesCoveredTitle}</h2>
              <p className="text-[#CBD5E1] leading-relaxed">{c.servicesCoveredBody}</p>
            </section>
            <p className="text-[#CBD5E1] leading-relaxed mb-8 rounded-xl border border-white/10 bg-white/[0.04] p-5">
              {c.note}
            </p>
            <div className="space-y-8">
              {c.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold text-white">{section.heading}</h2>
                  <p className="text-[#CBD5E1] leading-relaxed">{section.body}</p>
                  {"linkHref" in section && section.linkHref && (
                    <p>
                      <Link
                        href={section.linkHref}
                        locale={locale}
                        className="text-[#00D4FF] hover:underline"
                      >
                        {section.linkLabel}
                      </Link>
                    </p>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
