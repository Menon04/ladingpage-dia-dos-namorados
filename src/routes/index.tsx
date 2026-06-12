import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import {
  WavyDivider,
  LeafDivider,
  HeartIcon,
  EnvelopeIllustration,
} from "@/components/Decorations";
import { PhotoModal } from "@/components/PhotoModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para meu amor, Rebeca" },
      {
        name: "description",
        content: "A handwritten love letter and tribute, made with care.",
      },
      { property: "og:title", content: "Para você — A Love Letter" },
      {
        property: "og:description",
        content: "A handwritten love letter and tribute, made with care.",
      },
    ],
  }),
  component: Index,
});

const reasons = [
  { icon: "✿", title: "[MOTIVO 1]", body: "Seu olhar de apaixonada" },
  {
    icon: "☼",
    title: "[MOTIVO 2]",
    body: "Seu carinho, amor e preocupacao que voce demonstra todos os dias",
  },
  {
    icon: "♡",
    title: "[MOTIVO 3]",
    body: "Sua paixão e carinho nao só pelas pessoas, mas pelas coisas que você gosta",
  },
  {
    icon: "✦",
    title: "[MOTIVO 4]",
    body: "Seu sorriso perfeito",
  },
  { icon: "❀", title: "[MOTIVO 5]", body: "Seu cheiro viciante" },
  { icon: "✶", title: "[MOTIVO 6]", body: "Sua beleza descomunal" },
];

const gallery = [
  { caption: "Fotinha 1", h: "h-72" },
  { caption: "Fotinha 2", h: "h-56" },
  { caption: "Fotinha 3", h: "h-64" },
  { caption: "Fotinha 4", h: "h-80" },
  { caption: "Fotinha 5", h: "h-60" },
  { caption: "Fotinha 6", h: "h-72" },
];

function Index() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="bg-gradient-hero relative px-6 pt-24 pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="font-hand text-2xl text-wine/70">— para sempre —</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="font-hand mt-3 text-7xl leading-[0.95] text-wine sm:text-8xl md:text-9xl">
              Para você
            </h1>
          </Reveal>
          <Reveal delay={260}>
            <p className="mx-auto mt-8 max-w-xl text-base text-muted-foreground sm:text-lg">
              O amor da minha vida, minha bequita. Ou do jeito que gosto de chamar "becks".
            </p>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-14 flex justify-center">
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-[2rem] bg-rose-soft/60"
                  style={{ transform: "rotate(-2deg)" }}
                />
                <img
                  src="/Nossa-foto.jpeg"
                  alt="Nossa foto"
                  className="relative h-72 w-72 rounded-[2rem] shadow-soft sm:h-96 sm:w-96 object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WavyDivider />

      {/* OUR STORY */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div
              className="relative mx-auto w-full max-w-md"
              style={{ transform: "rotate(-2deg)" }}
            >
              <img
                src="/bequita-interclasse.jpeg"
                alt="Bequita interclasse"
                className="h-96 w-full rounded-3xl shadow-polaroid object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div
              className="paper-texture relative rounded-3xl p-10 shadow-paper"
              style={{ transform: "rotate(1deg)" }}
            >
              <h2 className="font-hand text-5xl text-wine">Nossa história</h2>
              <div className="mt-2 h-[2px] w-20 bg-rose" />
              <p className="mt-6 font-hand text-2xl leading-relaxed text-foreground/80">
                Eu gosto muito de festas juninas pois ela me lembra exatamente a epoca em que nos
                conhecemos, o dia e a situação
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Aquela cartinha nao ter chegado em voce e ter me dado coragem para enviar a mensagem
                no insta talvez tenha sido uma obra e tanto do destino :D
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <LeafDivider />

      {/* GALLERY */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="font-hand text-5xl text-wine sm:text-6xl">Nossos momentos</h2>
              <p className="mt-3 text-muted-foreground">[as fotinhas favoritas]</p>
            </div>
          </Reveal>
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {gallery.map((g, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className="mb-8 break-inside-avoid"
                style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.8}deg)` }}
              >
                <figure
                  className="bg-paper p-4 pb-12 shadow-polaroid cursor-pointer transition-transform hover:scale-[1.02]"
                  onClick={() => setSelectedIdx(i)}
                >
                  <img
                    src={`/momento-${i + 1}.jpeg`}
                    alt={`Momento ${i + 1}`}
                    className={`w-full ${g.h} object-cover`}
                  />
                  <figcaption className="font-hand mt-4 text-center text-2xl text-wine/80">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* REASONS */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="font-hand text-5xl text-wine sm:text-6xl">
                As coisas que eu amo em você
              </h2>
              <p className="mt-3 text-muted-foreground">[uma listinha]</p>
            </div>
          </Reveal>
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {reasons.map((r, i) => {
              const palette = [
                "bg-[oklch(0.95_0.05_25)]",
                "bg-[oklch(0.94_0.04_135)]",
                "bg-[oklch(0.96_0.04_80)]",
                "bg-[oklch(0.93_0.06_20)]",
                "bg-[oklch(0.95_0.035_120)]",
                "bg-[oklch(0.96_0.045_50)]",
              ];
              const rotations = [-2.5, 1.8, -1, 2.2, -1.6, 1.2];
              return (
                <Reveal
                  key={i}
                  delay={i * 90}
                  className="mb-6 break-inside-avoid"
                  style={{ transform: `rotate(${rotations[i % rotations.length]}deg)` }}
                >
                  <div
                    className={`${palette[i % palette.length]} rounded-sm p-6 shadow-soft`}
                    style={{
                      clipPath: "polygon(2% 4%, 98% 0%, 100% 96%, 96% 100%, 4% 98%, 0% 6%)",
                    }}
                  >
                    <div className="font-hand text-4xl text-wine">{r.icon}</div>
                    <h3 className="font-hand mt-2 text-3xl text-wine">{r.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/75">{r.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <LeafDivider />

      {/* LETTER */}
      <section className="bg-gradient-letter px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="flex justify-center">
              <EnvelopeIllustration />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-hand mt-6 text-5xl text-wine sm:text-6xl">Uma cartinha pra você</h2>
          </Reveal>
          <Reveal delay={300}>
            <article
              className="paper-texture mx-auto mt-10 rounded-3xl p-10 text-left shadow-paper sm:p-14"
              style={{ transform: "rotate(-0.6deg)" }}
            >
              <p className="font-hand text-3xl text-wine">Meu amor bequita,</p>
              <p className="font-hand mt-6 text-2xl leading-relaxed text-foreground/85">
                Não sei porque demorei tanto pra fazer isso, e ate fico meio envergonhado de so
                fazer agora, mas antes tarde do que nunca né becks. Por isso nessa cartinha venho
                expressar que eu te amo, que mais do que te amar eu vivo por você.
              </p>
              <p className="font-hand mt-6 text-2xl leading-relaxed text-foreground/85">
                Muito obrigado por me suportar, esse poço de ignorancia e deboche que as vezes eu
                sou, mas imagino que as vezes eu consigo transparecer o quanto eu te amo e o quanto
                voce importa pra mim e isso te de motivos pra aguentar kkk. Obrigado por estar todos
                esses anos comigo. Obrigado por acordar sempre me dando um bom dia, sempre me
                recebendo com esse seu sorriso lindo, seu olhar maravilhoso e sua voz doce. Te amo
                pra sempre!
              </p>
              <p className="font-hand mt-10 text-right text-3xl text-wine">
                — pra sempre o maionese
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
          <HeartIcon size={28} />
          <p className="font-hand text-xl text-wine/70">[ 03 · 08 · 2022 ]</p>
        </div>
      </footer>
      {selectedIdx !== null && (
        <PhotoModal
          images={gallery}
          currentIndex={selectedIdx}
          onClose={() => setSelectedIdx(null)}
          onNavigate={(i) => setSelectedIdx(i)}
        />
      )}
    </main>
  );
}
