import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/Section";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Mail, Instagram, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Aplikuj na coaching — Lean&Strong" },
      { name: "description", content: "Aplikuj na trening 1-na-1 lub coaching online w Lean&Strong. Napisz o swoich celach — odpowiem w ciągu 48 godzin." },
      { property: "og:title", content: "Aplikuj na coaching — Lean&Strong" },
      { property: "og:description", content: "Zrób pierwszy krok. Aplikuj na coaching już dziś." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Podaj swoje imię").max(80),
  email: z.string().trim().email("Podaj poprawny adres e-mail").max(160),
  age: z.string().trim().min(1, "Pole wymagane").max(3),
  program: z.string().min(1, "Wybierz program"),
  goals: z.string().trim().min(20, "Napisz trochę więcej (min. 20 znaków)").max(1000),
});

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <Section className="pb-10">
        <Eyebrow>Aplikuj na coaching</Eyebrow>
        <h1 className="mt-5 text-5xl lg:text-7xl max-w-3xl">Zbudujmy razem Twoje najsilniejsze ciało.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Wypełnij formularz poniżej — czytam każde zgłoszenie osobiście i odpowiadam w ciągu 48 godzin.
        </p>
      </Section>

      <Section className="pt-10">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="rounded-3xl bg-sage-soft border border-matcha p-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-matcha">
                  <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="mt-6 text-3xl">Zgłoszenie przyjęte!</h2>
                <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                  Dziękuję za zgłoszenie. Osobiście przejrzę Twoje cele i odpowiem w ciągu 48 godzin.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl bg-background border border-border p-8 lg:p-10 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Imię i nazwisko" name="name" error={errors.name} />
                  <Field label="E-mail" name="email" type="email" error={errors.email} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Wiek" name="age" type="number" error={errors.age} />
                  <div>
                    <label className="text-sm font-semibold">Interesujący program</label>
                    <select
                      name="program"
                      defaultValue=""
                      className="mt-2 w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-matcha"
                    >
                      <option value="" disabled>Wybierz program</option>
                      <option>Trening personalny 1-na-1</option>
                      <option>Coaching online</option>
                      <option>Rekompozycja sylwetki</option>
                      <option>Pośladki & klepsydra</option>
                      <option>Jeszcze nie wiem</option>
                    </select>
                    {errors.program && <p className="mt-1.5 text-xs text-destructive">{errors.program}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold">Twoje cele</label>
                  <textarea
                    name="goals"
                    rows={6}
                    placeholder="Napisz o swoich celach, obecnym treningu i tym, co chciałabyś osiągnąć…"
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-matcha resize-none"
                  />
                  {errors.goals && <p className="mt-1.5 text-xs text-destructive">{errors.goals}</p>}
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-semibold text-background hover:bg-matcha-deep transition group"
                >
                  Wyślij zgłoszenie <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-sage-soft p-7">
              <h3 className="text-xl font-bold">Co dalej</h3>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li><strong className="text-foreground">1.</strong> Osobiście przeglądam Twoje zgłoszenie.</li>
                <li><strong className="text-foreground">2.</strong> Umawiamy bezpłatną 20-minutową rozmowę.</li>
                <li><strong className="text-foreground">3.</strong> Jeśli pasujemy do siebie, startujemy z programem.</li>
              </ol>
            </div>
            <div className="rounded-3xl border border-border p-7">
              <h3 className="text-xl font-bold">Inne formy kontaktu</h3>
              <a href="mailto:hello@leanstrong.co" className="mt-4 flex items-center gap-3 text-sm hover:text-matcha-deep">
                <Mail className="h-4 w-4" /> hello@leanstrong.co
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-3 text-sm hover:text-matcha-deep">
                <Instagram className="h-4 w-4" /> @leanstrong.coach
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input
        name={name}
        type={type}
        className="mt-2 w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-matcha"
      />
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
