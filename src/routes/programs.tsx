import { createFileRoute } from "@tanstack/react-router";
import offerLineOne from "@/assets/figma-offer-line-1.svg";
import offerLineTwo from "@/assets/figma-offer-line-2.svg";
import offerCardLine from "@/assets/figma-offer-card-line.svg";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Oferta — GosiaGains" },
      { name: "description", content: "Treningi stacjonarne, prowadzenie online oraz indywidualne plany treningowe." },
      { property: "og:title", content: "Oferta — GosiaGains" },
      { property: "og:description", content: "Wybierz formę współpracy dopasowaną do Twojego celu i możliwości." },
    ],
  }),
  component: Programs,
});

const offers = [
  {
    title: "Treningi stacjonarne",
    eyebrow: "Szlak 77, 31-153 Kraków",
    sections: [
      <p key="meeting" className="font-bold">
        Spotkamy się na <span className="font-unbounded">Zdrowofit</span>
      </p>,
      <div key="first">
        <p className="font-semibold"><span className="font-unbounded">1 Trening</span> - testy sprawnościowe</p>
        <p className="mt-2 text-[7px] font-light leading-[1.2]">
          Będziemy wykonywać ćwiczenia, które pozwolą mi ocenić Twój stan sprawności. Otrzymasz także rozgrzewkę, żebyś mogła przygotować się do treningu przed jego rozpoczęciem.
        </p>
      </div>,
      <p key="next" className="font-medium">
        <span className="font-unbounded font-semibold">Dalej</span> - rozpoczniemy wspólną pracę nad osiągnięciem założonego celu
      </p>,
    ],
  },
  {
    title: "Prowadzenie Online",
    eyebrow: "Kontakt: Wybrana Aplikacja",
    sections: [
      <p key="internet" className="text-[12.5px] font-bold">
        Działamy przez <span className="font-unbounded">internet</span>
      </p>,
      <div key="plan">
        <p className="font-medium">Otrzymasz spersonalizowany plan ćwiczeń</p>
        <p className="mt-2 text-[7px] font-light leading-[1.2]">
          Co tydzień lub co kilka dni przesyłasz raporty z wagą, samopoczuciem i nagraniami wideo z wykonywanych ćwiczeń.
        </p>
      </div>,
      <p key="analysis" className="font-medium">
        Analizujemy Twoje postępy i <span className="font-unbounded">na bieżąco</span> dostosowujemy plan
      </p>,
    ],
  },
  {
    title: "Plany treningowe",
    eyebrow: "Ankieta + Wywiad",
    sections: [
      <div key="tailored">
        <p className="text-[12.5px] font-bold">Plan dopasowany <span className="font-unbounded">do Ciebie</span></p>
        <p className="mt-2 font-light leading-[1.25]">
          Na podstawie przekazanych informacji analizuję Twoje potrzeby i przygotowuję spersonalizowany plan.
        </p>
      </div>,
      <p key="details" className="font-light leading-[1.25]">
        Zgodny z Twoim celem, poziomem zaawansowania, możliwościami czasowymi, stanem zdrowia oraz sprzętem, do którego masz dostęp
      </p>,
      <p key="continuation" className="font-bold">+ Kontynuacje planu i progresje</p>,
    ],
  },
];

function Programs() {
  return (
    <section className="relative isolate min-h-[633px] overflow-hidden border-b border-white/20 bg-black px-6 pb-20 pt-8 text-white sm:px-10 lg:px-[3.68vw] lg:pb-[119px]">
      <div className="pointer-events-none absolute inset-x-0 top-[60px] hidden h-[390px] overflow-hidden lg:block" aria-hidden="true">
        <img src={offerLineOne} alt="" className="absolute left-[-64px] top-[0] h-[366px] w-[1704px] max-w-none" />
        <img src={offerLineTwo} alt="" className="absolute left-[-98px] top-[7px] h-[383px] w-[1698px] max-w-none" />
      </div>

      <h1 className="relative z-10 text-center font-unbounded text-[clamp(44px,4.2vw,60px)] font-bold leading-none tracking-[-0.045em] text-white">
        OFERTA
      </h1>

      <div className="relative z-10 mx-auto mt-16 grid max-w-[946px] gap-8 md:grid-cols-2 lg:mt-[109px] lg:grid-cols-3 lg:gap-[88px]">
        {offers.map((offer) => (
          <article key={offer.title} className="min-h-[310px] border-2 border-[#CAA964] bg-black px-[15px] pb-6 pt-[15px] lg:h-[310px] lg:min-h-0">
            <h2 className="whitespace-nowrap font-montserrat text-[21px] font-bold leading-tight tracking-[-0.03em] text-white">
              {offer.title}
            </h2>
            <img src={offerCardLine} alt="" className="mt-1 h-px w-full" />
            <p className="mt-[25px] px-[6px] font-montserrat text-[7px] font-medium text-[#B7B5B2]">{offer.eyebrow}</p>
            <div className="mt-2 space-y-[17px] px-[6px] font-montserrat text-[9.5px] leading-normal text-white">
              {offer.sections}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
