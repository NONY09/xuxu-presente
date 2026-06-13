import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Music2, Pause, Sparkles, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para Jaquiline — Com amor ❤️" },
      {
        name: "description",
        content:
          "Um presente digital feito do coração para Jaquiline. Nossa história, nossa carta de amor e o contador do nosso tempo juntos.",
      },
      { property: "og:title", content: "Para Jaquiline — Com amor ❤️" },
      {
        property: "og:description",
        content: "Entre bilhões de pessoas no mundo, foi você que meu coração escolheu.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LoveSite,
});

/* ---------- Starry / particles canvas ---------- */
function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random(),
      s: Math.random() * 0.02 + 0.005,
      g: Math.random() > 0.85,
    }));
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        st.a += st.s;
        const alpha = (Math.sin(st.a) + 1) / 2;
        ctx.beginPath();
        ctx.fillStyle = st.g
          ? `rgba(240, 199, 110, ${alpha})`
          : `rgba(255, 232, 240, ${alpha * 0.9})`;
        ctx.shadowBlur = st.g ? 8 : 4;
        ctx.shadowColor = st.g ? "#f0c76e" : "#ffd9e3";
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onR = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onR);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onR);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}

/* ---------- Floating hearts ambient ---------- */
function FloatingHearts() {
  const items = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        dur: 14 + Math.random() * 12,
        size: 10 + Math.random() * 18,
        op: 0.15 + Math.random() * 0.35,
      })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {items.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-[-40px] text-rose-300"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            opacity: h.op,
            animation: `floatUp ${h.dur}s linear ${h.delay}s infinite`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}

/* ---------- Counter ---------- */
function useLoveTime(startISO: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return useMemo(() => {
    const start = new Date(startISO).getTime();
    let diff = Math.max(0, now - start);
    const sec = Math.floor(diff / 1000) % 60;
    const min = Math.floor(diff / 60000) % 60;
    const hr = Math.floor(diff / 3600000) % 24;
    const totalDays = Math.floor(diff / 86400000);
    const startD = new Date(startISO);
    const nowD = new Date(now);
    let years = nowD.getFullYear() - startD.getFullYear();
    let months = nowD.getMonth() - startD.getMonth();
    let days = nowD.getDate() - startD.getDate();
    if (days < 0) {
      months -= 1;
      const prev = new Date(nowD.getFullYear(), nowD.getMonth(), 0).getDate();
      days += prev;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days, hr, min, sec, totalDays };
  }, [now, startISO]);
}

/* ---------- Gold heart confetti ---------- */
function HeartConfetti({ run }: { run: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 2.5 + Math.random() * 2,
        size: 14 + Math.random() * 18,
        gold: Math.random() > 0.5,
        rot: Math.random() * 360,
      })),
    [run],
  );
  if (!run) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            top: "-40px",
            left: `${p.left}%`,
            fontSize: p.size,
            color: p.gold ? "#f0c76e" : "#ff6b8a",
            textShadow: p.gold
              ? "0 0 12px rgba(240,199,110,.8)"
              : "0 0 10px rgba(255,107,138,.6)",
            transform: `rotate(${p.rot}deg)`,
            animation: `fall ${p.dur}s cubic-bezier(.3,.7,.4,1) ${p.delay}s forwards`,
          }}
        >
          {p.gold ? "✦" : "❤"}
        </span>
      ))}
    </div>
  );
}

/* ---------- Typed letter ---------- */
const LETTER = `Meu amor,

Hoje eu queria te entregar algo diferente. Não é só uma página na internet. É um pedacinho do meu coração feito para você.

Jaquiline, minha Xuxu, minha Pituca, minha Pituxa, minha Bolinha… você sabe que a gente já passou por muita coisa juntos. Nem tudo foi fácil. Teve dia difícil, teve silêncio, teve medo, teve fase complicada, teve momento em que talvez o mundo parecesse pesado demais.

Mas mesmo com tudo isso, a gente continuou aqui.

E é isso que torna nosso amor tão especial.

Porque amar de verdade não é só sorrir quando tudo está bem. Amar de verdade é escolher ficar, cuidar, tentar, conversar, perdoar, recomeçar e continuar segurando a mão um do outro mesmo quando a caminhada não parece simples.

Você foi e continua sendo uma das partes mais bonitas da minha vida.

Com você, eu aprendi que amor não é só palavra bonita. Amor é presença. É saudade. É cuidado. É querer ver a pessoa bem. É lembrar dela em cada detalhe do dia. É sentir que, no meio de tanta gente no mundo, existe alguém que faz tudo valer a pena.

E esse alguém é você.

Obrigado por existir na minha vida. Obrigado pelos momentos bons, pelos sorrisos, pelas conversas, pelos abraços, pelas lembranças e até pelas dificuldades que fizeram a gente entender o quanto esse sentimento é forte.

Eu não sei explicar perfeitamente tudo que sinto, mas sei de uma coisa:

meu coração reconhece você.

E se a vida me desse a chance de escolher de novo, em outro tempo, em outro lugar, em outra versão da nossa história…

eu escolheria você novamente.

Hoje, amanhã e em todos os dias que ainda virão.

Eu te amo, meu amor. ❤️`;

const REASONS = [
  "Eu amo o seu jeito.",
  "Eu amo quando você sorri.",
  "Eu amo cuidar de você.",
  "Eu amo quando você me chama de amor.",
  "Eu amo a paz que você traz para minha vida.",
  "Eu amo até suas manias.",
  "Eu amo nossa história, mesmo com tudo que já passamos.",
  "Eu amo você por inteira.",
];

function LoveSite() {
  const [entered, setEntered] = useState(false);
  const [modal, setModal] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const t = useLoveTime("2024-02-21T00:00:00");

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (musicOn) {
      a.pause();
      setMusicOn(false);
    } else {
      a.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    }
  };

  const triggerConfetti = () => {
    setConfetti(false);
    setTimeout(() => setConfetti(true), 30);
    setTimeout(() => setConfetti(false), 5000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0508] text-rose-50">
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-110vh) scale(.8); opacity: 0; }
        }
        @keyframes fall {
          to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .gold-text {
          background: linear-gradient(120deg, #f4d98a 0%, #f0c76e 25%, #fff4d0 45%, #f0c76e 65%, #b9893a 100%);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 6s ease-in-out infinite;
          filter: drop-shadow(0 0 24px rgba(240,199,110,.35));
        }
        .glass {
          background: linear-gradient(135deg, rgba(70, 10, 25, .45), rgba(20, 5, 15, .55));
          backdrop-filter: blur(18px) saturate(140%);
          border: 1px solid rgba(240, 199, 110, .22);
          box-shadow: 0 20px 60px -20px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.05);
        }
        .vinho-grad {
          background: radial-gradient(ellipse at top, #2a0814 0%, #0a0508 60%);
        }
        .btn-gold {
          background: linear-gradient(135deg, #f0c76e, #b9893a);
          color: #2a0814;
          font-weight: 700;
          box-shadow: 0 10px 30px -8px rgba(240,199,110,.5), inset 0 1px 0 rgba(255,255,255,.4);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 16px 36px -10px rgba(240,199,110,.65); }
        .btn-gold:active { transform: translateY(0); }
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(240,199,110,.4), transparent);
        }
        @media (max-width: 640px) {
          .letter-text { font-size: 1rem; }
        }
      `}</style>

      <StarField />
      <FloatingHearts />

      {/* Music (optional) */}
      <audio
        ref={audioRef}
        loop
        src="/music.mp3"
        preload="none"
        aria-hidden="true"
      />
      {entered && (
        <button
          onClick={toggleMusic}
          aria-label={musicOn ? "Pausar música" : "Tocar música"}
          className="glass fixed bottom-5 right-5 z-[70] grid h-12 w-12 place-items-center rounded-full"
        >
          {musicOn ? <Pause size={18} className="text-amber-200" /> : <Music2 size={18} className="text-amber-200" />}
        </button>
      )}

      <HeartConfetti run={confetti} />

      {/* SCREEN 1: ENTRY */}
      <AnimatePresence>
        {!entered && (
          <motion.section
            key="entry"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-50 vinho-grad"
          >
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.2 }}
              >
                <Sparkles className="mx-auto mb-6 h-8 w-8 text-amber-300" />
                <h1 className="gold-text text-4xl font-semibold leading-tight sm:text-6xl">
                  Para Jaquiline,
                </h1>
                <p className="mt-4 max-w-xl text-lg text-rose-100/90 sm:text-2xl">
                  a mulher que mudou meu mundo.
                </p>
              </motion.div>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                onClick={() => setEntered(true)}
                className="btn-gold mt-12 rounded-full px-8 py-4 text-base sm:text-lg"
              >
                Abrir meu coração ❤️
              </motion.button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* MAIN EXPERIENCE */}
      {entered && (
        <main className="relative z-10">
          {/* SCREEN 2: REVEAL */}
          <section className="vinho-grad flex min-h-screen flex-col items-center justify-center px-6 text-center">
            <motion.h2
              initial={{ opacity: 0, letterSpacing: "0.6em", y: 40 }}
              animate={{ opacity: 1, letterSpacing: "0.05em", y: 0 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              className="gold-text text-5xl font-light sm:text-8xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Jaquiline
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1.4 }}
              className="mt-10 max-w-2xl text-lg text-rose-100/90 sm:text-2xl"
            >
              Entre bilhões de pessoas no mundo, foi você que meu coração escolheu.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
              className="mt-12"
            >
              <Heart className="mx-auto h-6 w-6 animate-pulse text-rose-300" />
            </motion.div>
          </section>

          {/* SCREEN 3: LETTER */}
          <section className="px-5 py-20 sm:py-28">
            <div className="mx-auto max-w-2xl">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="gold-text mb-10 text-center text-3xl font-semibold sm:text-4xl"
              >
                Uma carta pra você
              </motion.h3>
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.4 }}
                className="glass letter-text rounded-3xl p-7 leading-relaxed text-rose-50/95 sm:p-10 sm:text-lg"
              >
                {LETTER.split("\n\n").map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: Math.min(i * 0.08, 0.6) }}
                    className="mb-5 last:mb-0"
                  >
                    {p}
                  </motion.p>
                ))}
              </motion.article>
            </div>
          </section>

          <div className="divider mx-auto max-w-md" />

          {/* SCREEN 4: COUNTER */}
          <section className="px-5 py-20 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-lg text-rose-100/85 sm:text-xl"
              >
                Nosso amor está escrevendo sua história há:
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="glass mx-auto mt-8 grid grid-cols-3 gap-3 rounded-3xl p-6 sm:grid-cols-6 sm:gap-4 sm:p-8"
              >
                {[
                  ["Anos", t.years],
                  ["Meses", t.months],
                  ["Dias", t.days],
                  ["Horas", t.hr],
                  ["Min", t.min],
                  ["Seg", t.sec],
                ].map(([label, val]) => (
                  <div key={label as string} className="flex flex-col items-center">
                    <span className="gold-text text-3xl font-bold sm:text-5xl tabular-nums">
                      {String(val).padStart(2, "0")}
                    </span>
                    <span className="mt-1 text-xs uppercase tracking-widest text-rose-200/70 sm:text-sm">
                      {label as string}
                    </span>
                  </div>
                ))}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 1.2 }}
                className="mx-auto mt-8 max-w-xl text-base italic text-rose-100/85 sm:text-lg"
              >
                "Desde 21 de fevereiro de 2024, meu coração tem um lugar favorito: você."
              </motion.p>
            </div>
          </section>

          <div className="divider mx-auto max-w-md" />

          {/* SCREEN 5: GALLERY */}
          <section className="px-5 py-20 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="gold-text mb-10 text-center text-3xl font-semibold sm:text-4xl"
              >
                Nossas memórias
              </motion.h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[1, 2, 3, 4].map((n) => (
                  <motion.div
                    key={n}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: n * 0.1 }}
                    className="glass group relative aspect-[3/4] overflow-hidden rounded-2xl"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <Heart className="h-7 w-7 text-amber-300/80" />
                      <p className="mt-3 text-sm text-rose-100/80 sm:text-base">
                        Nossa memória {n}
                      </p>
                      <span className="mt-2 text-[10px] uppercase tracking-widest text-rose-200/40">
                        em breve
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <div className="divider mx-auto max-w-md" />

          {/* SCREEN 6: REASONS */}
          <section className="px-5 py-20 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="gold-text mb-10 text-center text-3xl font-semibold sm:text-4xl"
              >
                Motivos pelos quais eu te amo
              </motion.h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {REASONS.map((r, i) => (
                  <motion.div
                    key={r}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="glass rounded-2xl p-5"
                  >
                    <Heart className="mb-3 h-5 w-5 text-rose-300" />
                    <p className="text-base text-rose-50/95 sm:text-lg">{r}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <div className="divider mx-auto max-w-md" />

          {/* SCREEN 7: SURPRISE */}
          <section className="px-5 py-20 sm:py-28 text-center">
            <button
              onClick={() => setModal(true)}
              className="glass rounded-full px-8 py-4 text-base text-rose-100 transition hover:text-amber-200 sm:text-lg"
            >
              Não clique aqui 👀
            </button>
          </section>

          {/* SCREEN 8: FINAL */}
          <section className="vinho-grad px-5 py-28 text-center sm:py-36">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6 }}
              className="mx-auto max-w-2xl"
            >
              <Sparkles className="mx-auto mb-8 h-8 w-8 text-amber-300" />
              <p
                className="gold-text text-2xl leading-relaxed sm:text-4xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Em qualquer universo,
                <br />
                em qualquer tempo,
                <br />
                em qualquer vida…
              </p>
              <p className="mt-8 text-xl text-rose-50/95 sm:text-2xl">
                eu escolheria você novamente.
              </p>
              <p className="mt-10 text-sm uppercase tracking-[0.4em] text-amber-200/80">
                — Com amor ❤️
              </p>
            </motion.div>
          </section>
        </main>
      )}

      {/* SURPRISE MODAL */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
            onClick={() => setModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-md rounded-3xl p-7 text-center sm:p-9"
            >
              <button
                onClick={() => setModal(false)}
                aria-label="Fechar"
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-rose-100/70 hover:text-rose-50"
              >
                <X size={18} />
              </button>
              <Heart className="mx-auto mb-4 h-8 w-8 text-rose-300" />
              <h4 className="gold-text mb-3 text-2xl font-semibold">Verdade secreta</h4>
              <p className="text-base text-rose-50/95 sm:text-lg">
                Você desbloqueou uma verdade secreta: eu sou completamente apaixonado por você,
                minha Bolinha. ❤️
              </p>
              <button
                onClick={() => {
                  triggerConfetti();
                }}
                className="btn-gold mt-7 w-full rounded-full px-6 py-4 text-base sm:text-lg"
              >
                Eu também te amo
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
