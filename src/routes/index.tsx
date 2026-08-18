import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, Flame, HeartPulse, Sparkles, Star, Instagram } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import heroCoachImg from "@/assets/hero-current.jpeg";
import heroArrowDark from "@/assets/figma-hero-arrow-dark.svg";
import heroArrowLight from "@/assets/figma-hero-arrow-light.svg";
import offerLineTop from "@/assets/offer-line-top.svg";
import offerLineBottom from "@/assets/offer-line-bottom.svg";
import offerDivider from "@/assets/offer-divider.svg";
import aboutGosiaImg from "@/assets/about-gosia-1.png";
import aboutLineTop from "@/assets/about-line-top.svg";
import aboutLineBottom from "@/assets/about-line-bottom.svg";
import trainerImg from "@/assets/trainer.jpg";
import glutesImg from "@/assets/program-glutes.jpg";
import strengthImg from "@/assets/program-strength.jpg";
import recompImg from "@/assets/program-recomp.jpg";
import lifestyleImg from "@/assets/lifestyle.jpg";
import { Section, Eyebrow } from "@/components/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zbuduj silną sylwetkę i trenuj z większą pewnością" },
      { name: "description", content: "Trening siłowy i coaching rekompozycji sylwetki dla kobiet, które chcą kształtów, pewności siebie i atletycznej figury." },
      { property: "og:title", content: "Lean&Strong — Zbuduj silne i kobiece ciało" },
      { property: "og:description", content: "Coaching dla kobiet, które chcą zbudować mięśnie, wyrzeźbić pośladki i trwale zredukować tkankę tłuszczową." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-black text-white lg:min-h-[735px]">
        <div className="relative z-10 px-6 py-14 sm:px-10 lg:w-[60%] lg:px-[7.57vw] lg:pb-16 lg:pt-[68px]">
          <h1 className="max-w-[725px] font-unbounded text-[clamp(36px,3.7vw,53px)] font-semibold leading-[1.16] tracking-[-0.045em] text-white">
            Zbuduj silną <span className="text-[#CAA964]">sylwetkę</span>
            <br />i trenuj z większą
            <br /><span className="text-[#CAA964]">pewnością siebie</span>
          </h1>

          <div className="mt-6 max-w-[683px] space-y-4 font-montserrat text-[16px] font-normal leading-[1.2] text-[#DECCA6] lg:text-[20px]">
            <p>
              Pomagam kobietom redukować tkankę tłuszczową, kształtować sylwetkę i budować siłę. Nauczę Cię prawidłowej techniki oraz pokażę, jak trenować skutecznie, niezależnie od tego, czy dopiero zaczynasz, wracasz do aktywności po przerwie, a może nie widzisz efektów dotychczasowych treningów.
            </p>
            <p>
              Podczas naszej współpracy otrzymasz konkretny plan, profesjonalne wsparcie i przestrzeń, w której możesz czuć się swobodnie, bezpiecznie i zostać wysłuchana.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-[52px] lg:gap-[43px]">
            <Link
              to="/transformations"
              className="group flex h-10 w-full items-center justify-between rounded-full border border-[#CAA964] bg-black px-4 font-unbounded text-[12px] font-light text-white transition-colors hover:bg-[#CAA964] hover:text-black sm:w-[231px] lg:text-[14px]"
            >
              <span>Zobacz Metamorfozy</span>
              <img src={heroArrowLight} alt="" className="h-[15px] w-[16px] group-hover:brightness-0" />
            </Link>
            <Link
              to="/contact"
              className="flex h-10 w-full items-center justify-between rounded-full border border-black bg-[#CAA964] px-5 font-unbounded text-[12px] font-normal text-black transition-colors hover:bg-[#DECCA6] sm:w-[227px] lg:text-[14px]"
            >
              <span>Aplikuj o coaching</span>
              <img src={heroArrowDark} alt="" className="h-[15px] w-[16px]" />
            </Link>
          </div>
        </div>

        <div className="relative h-[620px] w-full overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:h-full lg:w-[40.07%]">
          <img
            src={heroCoachImg}
            alt="Trenerka na siłowni"
            width={1280}
            height={1920}
            className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
          />
        </div>
      </section>

      {/* OFFER */}
      <section className="relative isolate overflow-hidden bg-black px-6 pb-20 pt-7 text-white sm:px-10 lg:min-h-[857px] lg:px-[3.68vw] lg:pb-16">
        <img
          src={offerLineTop}
          alt=""
          className="pointer-events-none absolute left-[-4.45%] top-[176px] -z-10 hidden h-[366px] w-[118.4%] max-w-none lg:block"
        />
        <img
          src={offerLineBottom}
          alt=""
          className="pointer-events-none absolute left-[-6.8%] top-[183px] -z-10 hidden h-[384px] w-[117.9%] max-w-none lg:block"
        />

        <h2 className="text-center font-unbounded text-[clamp(42px,5.67vw,82px)] font-semibold leading-[1.2] tracking-[-0.045em]">
          OFERTA
        </h2>

        <div className="mx-auto mt-16 grid max-w-[1332px] gap-8 md:grid-cols-2 lg:mt-[140px] lg:grid-cols-3 lg:justify-between lg:gap-[clamp(32px,6.8vw,124px)]">
          <article className="min-h-[436px] border-2 border-[#CAA964] bg-black px-[21px] pb-8 pt-[17px]">
            <h3 className="whitespace-nowrap font-montserrat text-[clamp(22px,2.08vw,30px)] font-bold leading-normal">
              Treningi stacjonarne
            </h3>
            <img src={offerDivider} alt="" className="mt-0.5 h-px w-full" />
            <div className="px-2 pt-[27px] font-montserrat">
              <p className="text-[10px] font-semibold text-[#B7B5B2]">Szlak 77, 31-153 Kraków</p>
              <p className="mt-2 text-[14px] font-bold">
                Spotkamy się na <span className="font-unbounded">Zdrowofit</span>
              </p>
              <p className="mt-2 font-unbounded text-[13px] font-semibold">
                1 Trening - <span className="font-montserrat font-medium">testy sprawnościowe</span>
              </p>
              <p className="mt-2 text-[10px] font-light leading-[1.2]">
                Będziemy wykonywać ćwiczenia, które pozwolą mi ocenić Twój stan sprawności. Otrzymasz także rozgrzewkę, żebyś mogła przygotować się do treningu przed jego rozpoczęciem.
              </p>
              <p className="mt-8 font-unbounded text-[13px] font-semibold leading-[1.25]">
                Dalej - <span className="font-montserrat font-medium">rozpoczniemy wspólną pracę nad osiągnięciem założonego celu</span>
              </p>
            </div>
          </article>

          <article className="min-h-[436px] border-2 border-[#CAA964] bg-black px-[21px] pb-8 pt-[17px]">
            <h3 className="whitespace-nowrap font-montserrat text-[clamp(22px,2.08vw,30px)] font-bold leading-normal">
              Prowadzenie Online
            </h3>
            <img src={offerDivider} alt="" className="mt-0.5 h-px w-full" />
            <div className="px-2 pt-[27px] font-montserrat">
              <p className="text-[10px] font-medium text-[#B7B5B2]">Kontakt: Wybrana aplikacja</p>
              <p className="mt-2 text-[17px] font-bold">
                Działamy przez <span className="font-unbounded">internet</span>
              </p>
              <p className="mt-3 text-[13px] font-medium">Otrzymasz spersonalizowany plan ćwiczeń</p>
              <p className="mt-1 text-[10px] font-light leading-[1.2]">
                Co tydzień lub co kilka dni przesyłasz raporty z wagą, samopoczuciem i nagraniami wideo z wykonywanych ćwiczeń.
              </p>
              <p className="mt-9 text-[13px] font-medium leading-[1.3]">
                Analizujemy Twoje postępy i <span className="font-unbounded">na bieżąco</span> dostosowujemy plan
              </p>
            </div>
          </article>

          <article className="min-h-[436px] border-2 border-[#CAA964] bg-black px-[21px] pb-8 pt-[17px] md:col-span-2 md:mx-auto md:w-[calc(50%-16px)] lg:col-span-1 lg:mx-0 lg:w-auto">
            <h3 className="whitespace-nowrap font-montserrat text-[clamp(22px,2.08vw,30px)] font-bold leading-normal">
              Plany treningowe
            </h3>
            <img src={offerDivider} alt="" className="mt-0.5 h-px w-full" />
            <div className="px-2 pt-[27px] font-montserrat">
              <p className="text-[10px] font-medium text-[#B7B5B2]">Ankieta + Wywiad</p>
              <p className="mt-2 text-[17px] font-bold">
                Plan dopasowany <span className="font-unbounded">do Ciebie</span>
              </p>
              <p className="mt-3 text-[13px] font-light leading-[1.25]">
                Na podstawie przekazanych informacji analizuję Twoje potrzeby i przygotowuję spersonalizowany plan.
              </p>
              <p className="mt-5 text-[13px] font-light leading-[1.25]">
                Zgodny z Twoim celem, poziomem zaawansowania, możliwościami czasowymi, stanem zdrowia oraz sprzętem, do którego masz dostęp.
              </p>
              <p className="mt-6 text-[15px] font-bold">+ Kontynuacje planu i progresje</p>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative overflow-hidden border-b border-white bg-black text-white lg:min-h-[962px]">
        <div className="relative z-10 h-[620px] w-full overflow-hidden sm:h-[760px] lg:absolute lg:left-[2.43%] lg:top-[119px] lg:h-[735px] lg:w-[40.07%]">
          <img
            src={aboutGosiaImg}
            alt="Gosia, trenerka personalna"
            width={2731}
            height={4096}
            loading="lazy"
            className="h-full w-full -scale-x-100 object-cover object-[50%_20%]"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[32%] bg-gradient-to-r from-transparent to-black" />
        </div>

        <img
          src={aboutLineTop}
          alt=""
          className="pointer-events-none absolute left-[-3.5%] top-[141px] z-0 hidden h-[79px] w-[102%] max-w-none lg:block"
        />

        <div className="relative z-10 px-6 pb-20 pt-12 sm:px-10 lg:absolute lg:inset-y-0 lg:left-[46.5%] lg:w-[50.8%] lg:px-0 lg:pb-0 lg:pt-[88px]">
          <h2 className="font-montserrat text-[clamp(38px,3.68vw,53px)] font-bold leading-[0.94] tracking-[-0.035em]">
            Hej, jestem <span className="font-unbounded text-[#CAA964]">Gosia</span>
          </h2>
          <p className="mt-2 font-unbounded text-[clamp(18px,1.74vw,25px)] font-bold leading-[1.15]">
            może znasz mnie jako <span className="text-[#CAA964]">GosiaGains</span>
          </p>

          <p className="mt-16 max-w-[662px] font-montserrat text-[clamp(19px,2.08vw,30px)] font-normal leading-[1.02] lg:absolute lg:left-1 lg:top-[256px] lg:mt-0">
            Jestem trenerką personalną, instruktorką fitness i studentką V roku fizjoterapii.
            <br />Od 2,5 roku pomagam podopiecznym trenować i sięgać po wymarzone cele.
            <br />Łączę wiedzę medyczną z doświadczeniem treningowym i sportową pasją jako zwyciężczyni zawodów bikini fitness.
          </p>

          <p className="mt-8 font-montserrat text-[19.5px] font-normal lg:absolute lg:left-0 lg:top-[567px] lg:mt-0">
            + 10 Certyfikatów, a to dopiero początek
          </p>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center lg:absolute lg:left-1 lg:top-[621px] lg:mt-0 lg:gap-[91px]">
            <Link
              to="/about"
              className="flex h-[59px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#CAA964] px-3 font-montserrat text-[20px] font-normal text-white transition-colors hover:bg-[#DECCA6] hover:text-black sm:w-[318px] lg:text-[25px]"
            >
              Poznaj moją historię
            </Link>
            <Link
              to="/transformations"
              className="flex h-[59px] w-full items-center justify-center whitespace-nowrap rounded-full border border-white bg-white px-3 font-montserrat text-[20px] font-normal text-black transition-colors hover:bg-[#CAA964] sm:w-[318px] lg:text-[25px]"
            >
              Zobacz metamorfozy
            </Link>
          </div>
        </div>

        <img
          src={aboutLineBottom}
          alt=""
          className="pointer-events-none absolute left-[2.36%] top-[856px] z-0 hidden h-1 w-[101.7%] max-w-none lg:block"
        />
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <div className="bg-background border-y-2 border-foreground">
        <Section>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow>Oferta</Eyebrow>
              <h2 className="mt-5 text-4xl lg:text-6xl">Wybierz wsparcie, którego potrzebujesz.</h2>
            </div>
            <p className="max-w-md text-muted-foreground lg:pb-1">
              Cztery sposoby współpracy. Każdy oparty na jasnym planie, dobrej technice i rozwiązaniach, które mieszczą się w prawdziwym życiu.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {[
              {
                icon: Dumbbell,
                title: "Trening 1-na-1",
                desc: "Pracujemy razem na sali — nad techniką, siłą i swobodą w treningu.",
                details: ["2 spotkania / tydzień", "Plan treningowy", "Stały kontakt"],
              },
              {
                icon: HeartPulse,
                title: "Coaching online",
                desc: "Pełne prowadzenie z dowolnego miejsca, z regularnym feedbackiem i korektą planu.",
                details: ["Cotygodniowy check-in", "Analiza techniki", "Plan w aplikacji"],
              },
              {
                icon: Flame,
                title: "Rekompozycja sylwetki",
                desc: "Uporządkowany proces dla kobiet, które chcą budować mięśnie i redukować tkankę tłuszczową.",
                details: ["12 tygodni", "Trening + żywienie", "Pomiar postępów"],
              },
              {
                icon: Sparkles,
                title: "Pośladki & klepsydra",
                desc: "Program skupiony na rozwoju pośladków, mocnym core i proporcjach sylwetki.",
                details: ["Plan hipertrofii", "Progresja obciążeń", "Przewodnik makro"],
              },
            ].map((p, index) => (
              <Link
                key={p.title}
                to="/programs"
                className="group relative pt-12"
              >
                <div className={`absolute inset-x-0 top-0 h-24 rounded-[1.25rem] border-2 border-foreground px-6 pt-4 ${index % 2 === 0 ? "bg-matcha" : "bg-sage"}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em]">0{index + 1}</span>
                    <p.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="relative min-h-[285px] rounded-[1.75rem] border-2 border-foreground bg-white p-7 transition-transform duration-200 group-hover:-translate-y-1 sm:p-8">
                  <h3 className="text-2xl font-extrabold lg:text-3xl">{p.title}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{p.desc}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.details.map((detail) => (
                      <li key={detail} className="rounded-full border border-foreground bg-cream px-3 py-1.5 text-xs font-semibold">
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center justify-between border-t-2 border-foreground pt-5 text-sm font-bold">
                    <span>Zobacz szczegóły</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground bg-matcha transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-7 py-4 text-sm font-bold text-background transition-colors hover:bg-matcha hover:text-foreground"
            >
              Porównaj wszystkie programy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Section>
      </div>

      {/* TRANSFORMATIONS */}
      <Section>
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="max-w-xl">
            <Eyebrow>Prawdziwe efekty</Eyebrow>
            <h2 className="mt-5 text-4xl lg:text-5xl">Metamorfozy, które mówią same za siebie</h2>
          </div>
          <Link to="/transformations" className="inline-flex items-center gap-1 text-sm font-semibold text-matcha-deep hover:gap-2 transition-all">
            Zobacz wszystkie metamorfozy <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Emma, 28", goal: "−8 kg · +pośladki", img: recompImg },
            { name: "Lara, 32", goal: "Sylwetka klepsydry", img: glutesImg },
            { name: "Mia, 25", goal: "Pierwszy podciąg · −9% tłuszczu", img: strengthImg },
          ].map((t) => (
            <div key={t.name} className="group relative rounded-3xl overflow-hidden frame-card">
              <img src={t.img} alt={t.name} loading="lazy" width={1024} height={1024} className="aspect-[4/5] w-full origin-top object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                <p className="text-xs uppercase tracking-widest opacity-80">{t.goal}</p>
                <p className="text-xl font-bold mt-1">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <div className="bg-matcha text-foreground border-y-2 border-foreground">
        <Section>
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>Słowa klientek</Eyebrow>
            <h2 className="mt-5 text-4xl lg:text-5xl text-foreground">Silne ciała. Jeszcze silniejsza pewność siebie.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { name: "Hanna", quote: "W końcu czuję się atletycznie I kobieco. Mam mniejszą talię, większe pośladki — i jem więcej niż kiedykolwiek." },
              { name: "Justyna", quote: "Sophia dała mi plan, którego naprawdę mogłam się trzymać. Po 16 tygodniach jestem w najlepszej formie życia." },
              { name: "Nora", quote: "Przyrosty siły są nierealne. Robię podciągnięcia i kocham kształty, które zbudowałam." },
            ].map((t) => (
              <div key={t.name} className="rounded-3xl border-2 border-foreground p-7 bg-background shadow-soft">
                <div className="flex items-center gap-1 text-matcha-deep">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-base leading-relaxed text-foreground">"{t.quote}"</p>
                <p className="mt-6 text-sm font-semibold">— {t.name}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* INSTAGRAM */}
      <Section>
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>@leanstrong.coach</Eyebrow>
          <h2 className="mt-5 text-4xl lg:text-5xl">Codzienna inspiracja na Instagramie</h2>
          <p className="mt-4 text-muted-foreground">Treningi, wskazówki techniczne i kulisy pracy na siłowni.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[heroImg, glutesImg, strengthImg, recompImg, lifestyleImg, trainerImg].map((img, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img src={img} alt="Instagram" loading="lazy" width={512} height={512} className="h-full w-full origin-top object-cover object-top transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition flex items-center justify-center">
                <Instagram className="h-7 w-7 text-background opacity-0 group-hover:opacity-100 transition" />
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-foreground bg-matcha p-10 lg:p-20 shadow-elevated">
          <div className="absolute inset-0 bg-grain opacity-60" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl lg:text-6xl">Gotowa zbudować sylwetkę, której naprawdę chcesz?</h2>
            <p className="mt-5 text-lg text-foreground/80">
              Liczba miejsc w miesiącu jest ograniczona, by każda klientka miała moją pełną uwagę. Aplikuj, a osobiście przejrzę Twoje cele.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-base font-semibold text-background hover:bg-matcha-deep transition-colors group"
            >
              Aplikuj na coaching
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
