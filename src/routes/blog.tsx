import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/Section";
import { ArrowRight } from "lucide-react";
import glutesImg from "@/assets/program-glutes.jpg";
import strengthImg from "@/assets/program-strength.jpg";
import recompImg from "@/assets/program-recomp.jpg";
import lifestyleImg from "@/assets/lifestyle.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Lean&Strong" },
      { name: "description", content: "Artykuły o treningu pośladków, budowaniu mięśni u kobiet, strategiach redukcji i rekompozycji sylwetki." },
      { property: "og:title", content: "Blog — Lean&Strong" },
      { property: "og:description", content: "Teksty o treningu i żywieniu oparte na nauce, dla kobiet, które trenują siłowo." },
    ],
  }),
  component: Blog,
});

const posts = [
  { title: "5 ćwiczeń na pośladki, które naprawdę budują kształt", category: "Trening pośladków", read: "6 min", img: glutesImg, excerpt: "Zapomnij o niekończących się kickbackach. Te pięć ćwiczeń to fundament każdych świetnych pośladków, jakie wytrenowałam." },
  { title: "Ile białka naprawdę potrzebują kobiety, by budować mięśnie?", category: "Żywienie", read: "5 min", img: lifestyleImg, excerpt: "Ta liczba jest wyższa, niż Ci mówiono — i robi ogromną różnicę w rekompozycji sylwetki." },
  { title: "Prawda o cardio w redukcji tkanki tłuszczowej", category: "Redukcja", read: "7 min", img: strengthImg, excerpt: "Cardio nie jest wrogiem, ale nie jest też odpowiedzią. Oto co naprawdę robi robotę." },
  { title: "Rekompozycja sylwetki: buduj mięśnie, tracąc tłuszcz", category: "Rekompozycja", read: "8 min", img: recompImg, excerpt: "Tak, można robić jedno i drugie naraz. Oto schemat, który stosuję z każdą klientką." },
];

function Blog() {
  return (
    <>
      <Section className="pb-10">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-5 text-5xl lg:text-7xl max-w-3xl">Notatki o treningu, żywieniu i głowie.</h1>
      </Section>

      <Section className="pt-10">
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((p) => (
            <article key={p.title} className="group rounded-3xl overflow-hidden border border-border bg-background hover:shadow-elevated transition-all">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={640} className="h-full w-full origin-top object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-matcha-deep">
                  <span className="font-semibold">{p.category}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span>{p.read} czytania</span>
                </div>
                <h2 className="mt-4 text-2xl lg:text-3xl group-hover:text-matcha-deep transition-colors">{p.title}</h2>
                <p className="mt-3 text-muted-foreground">{p.excerpt}</p>
                <button type="button" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-foreground group-hover:gap-2 transition-all">
                  Czytaj artykuł <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
