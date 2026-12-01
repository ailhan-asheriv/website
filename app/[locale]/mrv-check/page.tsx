import { Suspense } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageScaffold from "../../components/sections/PageScaffold";
import Section from "../../components/sections/Section";
import MrvCheckClient from "../../components/MrvCheckClient";

export default async function MrvCheckPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "tr" ? "tr" : "en";

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-navy">
        <PageScaffold
          locale={loc}
          title="MRV fuel check"
          intro="Enter an IMO or vessel name. See 2022–2025 fuel per mile against the segment median — including ships that improved. No account required."
        />
        <Section variant="dark" id="mrv-check">
          <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <MrvCheckClient locale={loc} />
          </Suspense>
        </Section>
      </main>
      <Footer />
    </>
  );
}
