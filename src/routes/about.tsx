import { createFileRoute, Link } from "@tanstack/react-router";
import aboutPhoto from "@/assets/about-page-photo.png";
import aboutLineTop from "@/assets/about-line-top.svg";
import aboutTimeline from "@/assets/about-timeline.svg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "O mnie — GosiaGains" },
      {
        name: "description",
        content: "Poznaj Gosię — trenerkę personalną, instruktorkę fitness i studentkę fizjoterapii.",
      },
      { property: "og:title", content: "O mnie — GosiaGains" },
      {
        property: "og:description",
        content: "Moje doświadczenie, certyfikaty i podejście do świadomego treningu sylwetkowego.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="overflow-hidden bg-black text-white">
      <section className="relative min-h-[900px] px-6 pb-20 pt-12 sm:px-10 lg:min-h-[970px] lg:px-[29px] lg:pt-[74px]">
        <img
          src={aboutLineTop}
          alt=""
          className="pointer-events-none absolute left-[-3%] top-[124px] hidden h-[79px] w-[105%] max-w-none lg:block"
        />

        <div className="relative z-10 grid gap-12 lg:grid-cols-[550px_1fr] lg:gap-[28px]">
          <div className="relative mx-auto h-[690px] w-full max-w-[550px] overflow-hidden bg-[#1D1B1B] lg:h-[735px]">
            <img
              src={aboutPhoto}
              alt="Gosia — trenerka personalna"
              width={2731}
              height={4096}
              className="h-full w-full -scale-x-100 object-cover object-[50%_20%]"
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-r from-transparent to-black/80" />
          </div>

          <div className="relative z-10 lg:pt-[17px]">
            <h1 className="font-unbounded text-[clamp(40px,4.33vw,62px)] font-bold leading-[0.92] tracking-[-0.045em]">
              Hej, jestem <span className="text-[#CAA964]">Gosia</span>
            </h1>
            <p className="mt-2 font-unbounded text-[clamp(19px,2.05vw,29px)] font-bold leading-tight">
              może znasz mnie jako <span className="text-[#CAA964]">GosiaGains</span>
            </p>

            <div className="mt-20 max-w-[834px] space-y-8 font-montserrat text-[clamp(17px,1.74vw,25px)] leading-normal lg:mt-[86px]">
              <p>
                Trening siłowy i sylwetkowy od lat stanowi ważną część mojego życia. Dwukrotnie brałam udział w zawodach sylwetkowych, zajmując pierwsze i trzecie miejsce. Przygotowania do startów wymagały ode mnie regularnych treningów pięć razy w tygodniu, konsekwencji w realizowaniu planu oraz dużej dbałości o żywienie i regenerację.
              </p>
              <p>
                Dzięki temu poznałam proces kształtowania sylwetki nie tylko od strony teoretycznej, ale również z perspektywy własnego doświadczenia. Wiem, ile cierpliwości, systematyczności i zaangażowania wymaga osiągnięcie celu, dlatego nie proponuję szybkich rozwiązań. Pomagam budować proces, który można dopasować do możliwości, codziennych obowiązków i aktualnego poziomu sprawności.
              </p>
            </div>
          </div>
        </div>

        <h2 className="mt-16 text-center font-unbounded text-[clamp(25px,2.63vw,38px)] font-semibold lg:mt-20">
          Poznaj moją historię i doświadczenie
        </h2>
        <svg
          viewBox="0 0 646 100"
          aria-hidden="true"
          className="mx-auto mt-16 h-auto w-[min(80vw,646px)] overflow-visible"
        >
          <polyline
            points="0,0 323,63 646,0"
            fill="none"
            stroke="#CAA964"
            strokeWidth="3.5"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="32,43 323,100 614,43"
            fill="none"
            stroke="#CAA964"
            strokeWidth="3.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </section>

      <section className="px-0 py-20">
        <img
          src={aboutTimeline}
          alt="Doświadczenie i certyfikaty Gosi"
          width={1444}
          height={1904}
          className="mx-auto block h-auto w-full max-w-[1444px]"
        />
      </section>

      <section className="px-6 pb-28 pt-16 sm:px-10 lg:px-[9vw]">
        <div className="flex max-w-[1190px] items-start gap-5">
          <span className="mt-2 h-4 w-4 shrink-0 rounded-full bg-white" />
          <div>
            <h2 className="font-unbounded text-[clamp(28px,2.63vw,38px)] font-semibold">I na tym się nie zatrzymuję!</h2>
            <p className="mt-2 max-w-[1050px] font-montserrat text-lg leading-relaxed lg:text-[25px]">
              Regularnie poszerzam swoją wiedzę, aby prowadzić podopiecznych w sposób świadomy, indywidualny i zgodny z aktualną wiedzą naukową.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-20 flex max-w-[1160px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-center md:gap-12">
          <div className="flex items-center gap-5">
            <span className="h-[30px] w-[30px] shrink-0 rounded-full bg-white" aria-hidden="true" />
            <h2 className="font-unbounded text-[clamp(27px,2.63vw,38px)] font-semibold leading-tight">Pracuj pod moim okiem</h2>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-full bg-[#CAA964] px-8 py-4 font-montserrat text-lg text-white transition-colors hover:bg-[#DECCA6] hover:text-black"
          >
            Aplikuj o coaching
          </Link>
        </div>

        <div className="mt-24 flex flex-col gap-7">
          <div className="flex items-center gap-5">
            <span className="h-4 w-4 rounded-full bg-white" />
            <h2 className="font-unbounded text-[clamp(25px,2.63vw,38px)] font-semibold">Poznaj moje media społecznościowe</h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="flex w-fit items-center gap-3 rounded-full bg-[#CAA964] px-7 py-3 font-montserrat text-lg text-white transition-colors hover:bg-[#DECCA6] hover:text-black"
          >
            Instagram
          </a>
        </div>
      </section>
    </main>
  );
}
