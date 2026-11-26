import AnimatedSection from "@/components/AnimatedSection";
import SectionTitle from "@/components/SectionTitle";

export default function DatenschutzPage() {
  return (
    <AnimatedSection className="py-20 lg:py-24">
      <div className="mx-auto max-w-[900px] px-6 lg:px-8">
        <SectionTitle eyebrow="Rechtliches" title="Datenschutz" />
        <div className="rounded-[28px] bg-white p-8 leading-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <p>Diese statische Portfolio-Demo zeigt eine fiktive Kita.</p>
          <h2 className="mt-8 font-extrabold">Formulare</h2>
          <p>Bitte verwenden Sie ausschließlich Beispieldaten. Die Website überträgt und speichert keine Formulareingaben. Beim Ausprobieren werden die Felder geleert.</p>
          <h2 className="mt-8 font-extrabold">Hosting</h2>
          <p>Beim Hosting über GitHub Pages kann GitHub technische Zugriffsdaten verarbeiten. Weitere Informationen finden Sie in der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className="underline">Datenschutzerklärung von GitHub</a>.</p>
        </div>
      </div>
    </AnimatedSection>
  );
}
