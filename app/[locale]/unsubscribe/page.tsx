import { Suspense } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import UnsubscribeClient from "../../components/UnsubscribeClient";

export default async function UnsubscribePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-navy">
        <Suspense fallback={<p className="text-muted text-center pt-28">…</p>}>
          <UnsubscribeClient locale={locale === "tr" ? "tr" : "en"} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
