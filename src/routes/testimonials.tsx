import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/Section";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Opinie klientek — Lean&Strong" },
      { name: "description", content: "Co kobiety mówią o coachingu Lean&Strong — siła, pewność siebie, kształt sylwetki i efekty redukcji." },
      { property: "og:title", content: "Opinie klientek — Lean&Strong" },
      { property: "og:description", content: "Opinie kobiet, które zmieniły swoje ciała i pewność siebie." },
    ],
  }),
  component: Testimonials,
});

const reviews = [
  { name: "Hanna K.", tag: "Coaching online · 16 tygodni", quote: "Przyszłam po redukcję, zostałam dla siły. Robię martwy ciąg 1,5x masy ciała i czuję się bardziej kobieco niż kiedykolwiek. Oko Sophii do techniki jest nie z tej ziemi." },
  { name: "Justyna M.", tag: "Rekompozycja sylwetki", quote: "Próbowałam każdej diety. To był pierwszy raz, kiedy budowałam mięśnie JEDNOCZEŚNIE tracąc tłuszcz. Check-iny trzymały mnie w rytmie tydzień po tygodniu." },
  { name: "Nora L.", tag: "Pośladki & klepsydra", quote: "Mam mniejszą talię, większe pośladki i kocham to, jak leżą na mnie ubrania. Nie sądziłam, że powiem, że czekam na dzień nóg." },
  { name: "Ewa R.", tag: "Trening 1-na-1 · 6 miesięcy", quote: "Praca z Sophią na miejscu zmieniła moją relację z siłownią. Wchodzę i wiem dokładnie, co i dlaczego robię. Pewność siebie: pod sufitem." },
  { name: "Klara T.", tag: "Coaching online", quote: "Plan jest mądry. Żywienie do utrzymania. Wsparcie prawdziwe. Najlepiej wydane pieniądze na siebie." },
  { name: "Maja D.", tag: "Pośladki & klepsydra", quote: "Z omijania dnia nóg przeszłam do bicia rekordów. Sylwetka klepsydry to efekt, z którego jestem najbardziej dumna." },
];

function Testimonials() {
  return (
    <>
      <Section className="pb-10">
        <Eyebrow>Opinie</Eyebrow>
        <h1 className="mt-5 text-5xl lg:text-7xl max-w-3xl">Co mówią klientki.</h1>
      </Section>

      <Section className="pt-10">
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-3xl border border-border bg-background p-8 hover:shadow-soft transition relative">
              <Quote className="absolute top-6 right-6 h-8 w-8 text-matcha/40" />
              <div className="flex items-center gap-1 text-matcha-deep">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-5 text-lg leading-relaxed">"{r.quote}"</p>
              <div className="mt-6 pt-5 border-t border-border">
                <p className="font-bold">{r.name}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{r.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
