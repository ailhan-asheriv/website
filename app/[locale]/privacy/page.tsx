import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Link } from "../../../lib/routing";

const content = {
  en: {
    title: "Privacy Policy",
    subtitle: "Website privacy policy",
    lastUpdated: "Last updated: December 2026",
    servicesCoveredTitle: "Services Covered",
    servicesCoveredBody:
      "This Privacy Policy covers the asheriv.com marketing website, contact forms, cold B2B outreach related to EU MRV vessel analysis, site analytics, and high-level processing principles for Asheriv platform services (AshMOP, AshFI, AshSIM).",
    note:
      "Where more than one legal entity is involved, the controller for each activity is named below. Cold outreach is always under the Turkish company.",
    sections: [
      {
        heading: "1. Who we are (controllers)",
        body: "Cold B2B outreach (emails from info@asheriv.com, İYS-registered commercial electronic messages, related CRM records, demo-request and unsubscribe flows): ASHERIV Deniz Sistemleri Teknolojileri A.Ş., Türkiye, is the data controller. Contact: info@asheriv.com.\n\nMarketing website forms and general asheriv.com site analytics, and platform product accounts for AshMOP, AshFI, and AshSIM where those services are provided by the UK entity: A'SHERIV Intelligent Marine Technologies Ltd. is the data controller for that processing. Contact: info@asheriv.com.\n\nIf you are unsure which entity holds your data, email info@asheriv.com and we will confirm.",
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
        heading: "5. Legal basis (GDPR / KVKK)",
        body: "B2B outreach and related CRM records processed by ASHERIV Deniz Sistemleri Teknolojileri A.Ş. are based on legitimate interests (GDPR Art. 6(1)(f) / KVKK) in offering maritime analytics to vessel operators whose ships appear in public EU MRV data. When you tick the demo-request consent box, that submission is also processed on the basis of your consent for storing those details and contacting you about the analysis.",
      },
      {
        heading: "6. Retention",
        body: "If no business relationship follows, we delete contact data 24 months after the last interaction. Where a person or company objects to further contact, we keep a record of that objection indefinitely, because honouring it requires remembering it. That record contains only the email address and the date of the objection.",
      },
      {
        heading: "7. Your rights",
        body: "You may request access, correction, deletion, or object to processing (including opting out of outreach). Use the unsubscribe link in our emails for one-click removal, or contact info@asheriv.com. UK residents may also complain to the ICO at ico.org.uk. Data subjects in Türkiye may also apply under KVKK.",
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
    title: "Gizlilik Politikası",
    subtitle: "Web sitesi gizlilik politikası",
    lastUpdated: "Son güncelleme: Aralık 2026",
    servicesCoveredTitle: "Kapsanan Hizmetler",
    servicesCoveredBody:
      "Bu Gizlilik Politikası asheriv.com pazarlama web sitesini, iletişim formlarını, AB MRV gemi analizine ilişkin B2B soğuk çıkış iletişimini, site analitiğini ve Asheriv platform hizmetlerine (AshMOP, AshFI, AshSIM) ilişkin yüksek seviyeli veri işleme ilkelerini kapsar.",
    note:
      "Birden fazla tüzel kişi söz konusu olduğunda, her faaliyet için veri sorumlusu aşağıda ayrıca belirtilir. Soğuk çıkışın sorumlusu her zaman Türkiye'deki A.Ş.'dir.",
    sections: [
      {
        heading: "1. Biz kimiz (veri sorumluları)",
        body: "Soğuk B2B çıkış (info@asheriv.com adresinden gönderilen e-postalar, İYS'ye kayıtlı ticari elektronik iletiler, ilgili CRM kayıtları, demo talebi ve liste dışı kalma akışları): Veri sorumlusu ASHERIV Deniz Sistemleri Teknolojileri A.Ş., Türkiye'dir. İletişim: info@asheriv.com.\n\nPazarlama web sitesi formları ve asheriv.com genel site analitiği ile AshMOP, AshFI ve AshSIM platform hesapları (bu hizmetler Birleşik Krallık tüzel kişisi tarafından sunulduğunda): Veri sorumlusu A'SHERIV Intelligent Marine Technologies Ltd.'dir. İletişim: info@asheriv.com.\n\nVerinizin hangi tüzel kişide tutulduğundan emin değilseniz info@asheriv.com adresine yazın; netleştiririz.",
      },
      {
        heading: "2. Hangi kişisel verileri tutuyoruz",
        body: "Web formları ve çıkış iletişimi için: ad, iş e-postası, rol/unvan, şirket adı, isteğe bağlı telefon ve filo büyüklüğü tutulabilir. Demo formu gönderildiğinde onay zaman damgası ve IP adresi rıza kanıtı olarak saklanır. Kişisel verileri satmıyoruz.",
      },
      {
        heading: "3. Şirket ve gemi bağlamı nereden geliyor",
        body: "Çıkış iletişiminde kullanılan gemi performans bağlamı (DoC şirket adı, gemi adı/IMO, yoğunluk göstergeleri) kamuya açık AB MRV yayınından (THETIS-MRV) türetilir; özel sefer telemetrisi değildir. Kişisel iletişim bilgileri THETIS-MRV'den alınmaz.",
      },
      {
        heading: "4. Verileri nasıl kullanırız",
        body: "Gemiye özel analiz demosu sunmak, sorulara yanıt vermek, siteyi iyileştirmek ve ürünlerimize yönelik toplu ilgiyi anlamak için kullanırız. Soğuk çıkış, kamuya açık MRV'de yer alan işletmecilerle sınırlıdır.",
      },
      {
        heading: "5. Hukuki dayanak (KVKK/GDPR)",
        body: "ASHERIV Deniz Sistemleri Teknolojileri A.Ş. tarafından işlenen B2B çıkış ve CRM kayıtları, kamuya açık AB MRV verisinde yer alan gemilerin işletmecilerine denizcilik analitiği sunma konusundaki meşru menfaat (GDPR md. 6(1)(f) / KVKK) kapsamında işlenir. Demo formu onay kutusu işaretlendiğinde, bu gönderim aynı zamanda rızanıza dayanarak işlenir.",
      },
      {
        heading: "6. Saklama süresi",
        body: "İş ilişkisi oluşmazsa, iletişim verilerini son etkileşimden 24 ay sonra sileriz. Bir kişi veya şirket daha fazla iletişime itiraz ederse, itirazı yerine getirmek onu hatırlamayı gerektirdiği için bu itiraz kaydını süresiz tutarız. Bu kayıt yalnızca e-posta adresini ve itiraz tarihini içerir.",
      },
      {
        heading: "7. Haklarınız",
        body: "Erişim, düzeltme, silme talep edebilir veya işlemeye (çıkış dahil) itiraz edebilirsiniz. Tek tıkla çıkmak için e-postadaki bağlantıyı kullanın veya info@asheriv.com adresine yazın. Türkiye'deki ilgili kişiler KVKK kapsamında da başvurabilir. Birleşik Krallık sakinleri ico.org.uk üzerinden ICO'ya başvurabilir.",
      },
      {
        heading: "8. Çerezler ve analitik",
        body: "Bu web sitesi temel işlevsellik için gerekli çerezleri kullanır. asheriv.com üzerinde şu anda üçüncü taraf reklam veya analitik çerezleri çalıştırmıyoruz. Ayrıntılar için Çerez Politikamıza bakın.",
        linkHref: "/cookies",
        linkLabel: "Çerez Politikası",
      },
      {
        heading: "9. Ürün verileri",
        body: "AshMOP, ASHFI veya AshSIM kullanıcısıysanız, gemi analiz verileri, hesap bilgileri, BIM ve operasyonel kayıtlar ile filo verileri için hizmete özel gizlilik koşulları geçerli olabilir. Ayrıntılar için info@asheriv.com adresine yazın veya ürün sözleşmenize bakın.",
        linkHref: "/ashfi",
        linkLabel: "AshFI ürün sayfası",
      },
      {
        heading: "10. Değişiklikler",
        body: "Bu web sitesi Gizlilik Politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler güncellenmiş tarihle bu sayfada yayınlanacaktır.",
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
      <main id="main-content" className="pt-32 pb-12 min-h-screen bg-navy">
        <div className="container-width section-padding">
          <div className="max-w-4xl">
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-offwhite mb-2">
              {c.title}
            </h1>
            <p className="text-sm text-cyan mb-2">{c.subtitle}</p>
            <p className="text-sm text-muted-light mb-6">{c.lastUpdated}</p>
            <section className="mb-6 space-y-3 rounded-card border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold text-offwhite">{c.servicesCoveredTitle}</h2>
              <p className="text-muted-light leading-relaxed">{c.servicesCoveredBody}</p>
            </section>
            <p className="text-muted-light leading-relaxed mb-8 rounded-card border border-white/10 bg-white/[0.04] p-5">
              {c.note}
            </p>
            <div className="space-y-8">
              {c.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold text-offwhite">{section.heading}</h2>
                  {section.body.split("\n\n").map((para) => (
                    <p key={para.slice(0, 48)} className="text-muted-light leading-relaxed">
                      {para}
                    </p>
                  ))}
                  {"linkHref" in section && section.linkHref && (
                    <p>
                      <Link
                        href={section.linkHref}
                        locale={locale}
                        className="link-arrow"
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
