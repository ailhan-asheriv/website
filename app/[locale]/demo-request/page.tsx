import { Suspense } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import AshfiDemoForm from "../../components/sections/AshfiDemoForm";
import Section from "../../components/sections/Section";

export default async function DemoRequestPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-[#0A0F1E]">
        <Section variant="dark" id="demo-request">
          <div className="pt-24 pb-16">
            <Suspense fallback={<p className="text-[#9CA3AF] text-center">Loading…</p>}>
              <AshfiDemoForm locale={locale === "tr" ? "tr" : "en"} />
            </Suspense>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
