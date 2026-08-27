import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Sun, Wind, Leaf, Coffee } from "lucide-react";

const PEXELS = {
  url: "https://images.pexels.com/photos/34181336/pexels-photo-34181336.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  alt: "Vista aérea de uma cidade sob céu nublado — fotografia atmosférica ilustrativa.",
  photographer: "Malcoln Oliveira",
  photographerUrl: "https://www.pexels.com/@malcolnphoto",
};

const FEATURES = [
  {
    icon: Sun,
    title: "Luz natural",
    desc: "Ambiente arejado e iluminado, que reduz o estresse do animal durante a estadia.",
  },
  {
    icon: Wind,
    title: "Ventilação cuidada",
    desc: "Circulação de ar pensada para o conforto respiratório de cães e gatos.",
  },
  {
    icon: Leaf,
    title: "Espaço limpo",
    desc: "Higienização constante entre atendimentos. O cheiro da loja é o cheiro do cuidado.",
  },
  {
    icon: Coffee,
    title: "Espera tranquila",
    desc: "Cantinho para o dono aguardar com conforto enquanto o pet é atendido.",
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      id="ambiente"
      className="relative overflow-hidden bg-[#1E3225] py-24 text-[#F4EEE0] sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/3 h-[440px] w-[440px] rounded-full bg-[#5E7A5C]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 md:order-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[#3C5A45] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <motion.img
                src={PEXELS.url}
                alt={PEXELS.alt}
                loading="lazy"
                style={{ y: reduce ? 0 : imgY }}
                className="absolute inset-0 h-[116%] w-full object-cover"
              />
              {/* overlay to integrate with palette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3225]/85 via-[#1E3225]/30 to-[#1E3225]/40" />
              <div className="absolute inset-0 bg-[#2F4A37]/15 mix-blend-multiply" />

              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-[1.4rem] italic leading-snug text-[#F4EEE0] sm:text-[1.6rem]">
                  Um espaço pensado <br className="hidden sm:block" /> como um
                  jardim para o seu pet.
                </p>
              </div>
            </div>

            {/* floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -right-3 -top-3 rotate-3 rounded-2xl border border-[#D8CFB8] bg-[#FBF7EE] px-5 py-4 text-[#1E3225] shadow-xl sm:-right-6"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E7A5C]">
                Em São José
              </p>
              <p className="font-display text-xl font-semibold">dos Campos</p>
            </motion.div>
          </motion.div>

          {/* Text + features */}
          <div className="order-1 md:order-2">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#D9A679]"
            >
              O ambiente
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem] md:text-[3rem]"
            >
              Um lugar onde o animal{" "}
              <span className="italic text-[#D9A679]">respira fundo</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F4EEE0]/80"
            >
              O espaço é parte do cuidado. Por isso, cada canto da Floradas é
              preparado para que cães e gatos se sintam seguros — e para que
              você se sinta à vontade para perguntar, aguardar e voltar.
            </motion.p>

            <div className="mt-9 grid gap-2 overflow-hidden rounded-2xl border border-[#3C5A45] bg-[#3C5A45] lg:grid-cols-2">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-8% 0px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="bg-[#1E3225] p-5"
                  >
                    <Icon size={20} className="text-[#D9A679]" />
                    <h3 className="mt-3 font-display text-[1.05rem] font-semibold text-[#F4EEE0]">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4EEE0]/70">
                      {f.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Photo credit — separate sibling container */}
        <div className="mx-auto mt-16 max-w-2xl px-4">
          <p className="text-center text-[12px] leading-relaxed text-[#F4EEE0]/45">
            Fotografia atmosférica ilustrativa de{" "}
            <a
              href={PEXELS.photographerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-[#D9A679]"
            >
              {PEXELS.photographer}
            </a>{" "}
            via Pexels. Imagem conceitual, não representa o interior da loja.
          </p>
        </div>
      </div>
    </section>
  );
}
