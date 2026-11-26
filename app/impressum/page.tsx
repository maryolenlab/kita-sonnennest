import AnimatedSection from "@/components/AnimatedSection";
import SectionTitle from "@/components/SectionTitle";

export default function ImpressumPage() {
  return (
    <AnimatedSection className="py-20 lg:py-24">
      <div className="mx-auto max-w-[900px] px-6 lg:px-8">
        <SectionTitle eyebrow="Rechtliches" title="Impressum" />
        <div className="rounded-[28px] bg-white p-8 leading-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <h2 className="display-font text-3xl font-semibold">Über dieses Projekt</h2>
          <p className="mt-4">Kita SonnenNest ist eine fiktive Einrichtung. Die Website zeigt ein Gestaltungskonzept für ein Portfolio.</p>
          <a href="https://github.com/maryolenlab" className="underline">Projektprofil auf GitHub</a>
        </div>
      </div>
    </AnimatedSection>
  );
}
