import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/Section";
import { ArrowRight } from "lucide-react";
import recompImg from "@/assets/program-recomp.jpg";
import glutesImg from "@/assets/program-glutes.jpg";
import strengthImg from "@/assets/program-strength.jpg";
import trainerImg from "@/assets/trainer.jpg";
import lifestyleImg from "@/assets/lifestyle.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/transformations")({
  head: () => ({
    meta: [
      { title: "Metamorfozy klientek — Lean&Strong" },
      { name: "description", content: "Prawdziwe efekty przed i po kobiet, które zbudowały silne, atletyczne i kobiece sylwetki z coachingiem Lean&Strong." },
      { property: "og:title", content: "Metamorfozy klientek — Lean&Strong" },
      { property: "og:description", content: "Zdjęcia i historie kobiet, które zmieniły swoje ciała dzięki coachingowi opartemu na nauce." },
    ],
  }),
  component: Transformations,
});

const stories = [
  { name: "Ewa, 28", img: recompImg, weeks: 16, stat: "−8 kg · +4 cm pośladki", quote: "W końcu czuję się sobą — silna, wysmuklona i dumna." },
  { name: "Klara, 32", img: glutesImg, weeks: 20, stat: "Sylwetka klepsydry · −5 cm w talii", quote: "Kształty, których nie sądziłam, że zbuduję w wieku 32 lat." },
  { name: "Maja, 25", img: strengthImg, weeks: 12, stat: "Pierwszy podciąg · −9% tłuszczu", quote: "Jestem silniejsza niż w wieku 18 lat i dwa razy pewniejsza siebie." },
  { name: "Hanna, 30", img: trainerImg, weeks: 14, stat: "+3,5 kg masy mięśniowej", quote: "Jem więcej i wyglądam lepiej niż kiedykolwiek." },
  { name: "Justyna, 27", img: lifestyleImg, weeks: 18, stat: "−6 kg · większe pośladki", quote: "Proste, do utrzymania i naprawdę zadziałało." },
  { name: "Nora, 33", img: heroImg, weeks: 24, stat: "Atletyczna sylwetka · po ciąży", quote: "Odzyskałam sylwetkę sprzed ciąży — ale silniejszą i z kształtami." },
];

function Transformations() {
  return (
    <>
      <Section className="pb-10">
        <Eyebrow>Prawdziwe kobiety, prawdziwe efekty</Eyebrow>
        <h1 className="mt-5 text-5xl lg:text-7xl max-w-3xl">Metamorfozy.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Każda historia tutaj zaczęła się od jednej decyzji: zaufania procesowi, który naprawdę działa.
        </p>
      </Section>

      <Section className="pt-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((s) => (
            <article key={s.name} className="group rounded-3xl overflow-hidden bg-background border border-border hover:shadow-elevated transition-all">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={s.img} alt={s.name} loading="lazy" width={1024} height={1280} className="h-full w-full origin-top object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-matcha-deep">
                  <span>{s.weeks} tygodni</span>
                  <span className="font-semibold">{s.stat}</span>
                </div>
                <h3 className="mt-3 text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground italic">"{s.quote}"</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-[2.5rem] bg-foreground text-background p-10 lg:p-16 text-center">
          <h2 className="text-3xl lg:text-5xl text-background">Twoja metamorfoza może być następna.</h2>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-matcha px-7 py-4 text-base font-semibold text-primary-foreground hover:opacity-90 transition group">
            Aplikuj na coaching <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>
      </Section>
    </>
  );
}
