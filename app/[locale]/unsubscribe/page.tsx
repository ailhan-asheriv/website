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
      <main id="main-content" className="min-h-screen bg-[#0A0F1E]">
        <Suspense fallback={<p className="text-[#9CA3AF] text-center pt-28">…</p>}>
          <UnsubscribeClient locale={locale === "tr" ? "tr" : "en"} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
