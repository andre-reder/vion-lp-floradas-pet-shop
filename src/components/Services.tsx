import { motion, type Variants } from "framer-motion";
import {
  Scissors,
  Stethoscope,
  Home,
  Bone,
  GraduationCap,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Scissors,
    name: "Banho & Tosa Autorais",
    tag: "O mais pedido",
    desc:
      "Mais do que limpeza — uma tosa que valoriza o formato, o tipo de pelagem e o estilo de vida do seu animal. Produtos selecionados por sensibilidade de pele, secagem cuidadosa e acabamento feito à mão. Cada sessão termina com o seu pet cheiroso, leve e à vontade.",
  },
  {
    icon: Stethoscope,
    name: "Veterinária & Saúde",
    tag: "Consultas",
    desc:
      "Acompanhamento clínico para cães e gatos: consultas de rotina, vacinação, vermifugação e orientação preventiva. Focamos em explicar cada etapa, para que você saia compreendendo o que o seu animal precisa — e por quê.",
  },
  {
    icon: Home,
    name: "Hospedagem & Day Care",
    tag: "Para viagens",
    desc:
      "Um espaço preparado para receber o seu animal enquanto você viaja ou trabalha. Ambiente limpo, arejado e supervisionado, com rotina de passeio, alimentação e carinho. Você recebe fotos e atualizações ao longo da estadia.",
  },
  {
    icon: Bone,
    name: "Nutrição & Suplementação",
    tag: "Ração & dietas",
    desc:
      "Ajudamos a montar a alimentação certa para cada fase, porte e condição de saúde. Trabalhamos com rações premium, dietas específicas e suplementos. O objetivo é disposição, pelagem saudável e peso equilibrado no longo prazo.",
  },
  {
    icon: GraduationCap,
    name: "Adestramento & Comportamento",
    tag: "Filhotes & adultos",
    desc:
      "Educação positiva, baseada em reforço e paciência. Trabalhamos comandos básicos, socialização, controle de impulsos e pequenos ajustes de comportamento. O dono participa: o aprendizado precisa continuar em casa.",
  },
  {
    icon: ShoppingBag,
    name: "Pet Shop & Acessórios",
    tag: "Loja completa",
    desc:
      "Coleiras, guias, camas, brinquedos, roupas, potes e tudo o que compõe o dia a dia do seu animal. Selecionamos peças que unem função e durabilidade — e ajudamos você a escolher o que faz sentido para o seu pet, não o que está em promoção.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-[#F4EEE0] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-20 h-[300px] w-[300px] rounded-full bg-[#8BA888]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C2693C]"
            >
              Serviços
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.2rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#1E3225] sm:text-[3rem] md:text-[3.4rem]"
            >
              Tudo para o seu animal{" "}
              <span className="italic text-[#C2693C]">florescer</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-sm text-[15px] leading-relaxed text-[#3C4A3E] md:text-right"
          >
            Do banho semanal ao acompanhamento veterinário de uma vida inteira.
            Cada serviço é pensado como parte de um cuidado contínuo — não como
            uma tarefa isolada.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.name}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[#D8CFB8] bg-[#FBF7EE] p-6 shadow-[var(--shadow-subtle)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)] sm:p-7"
              >
                {/* hover accent line */}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#C2693C] to-[#D9A679] transition-transform duration-500 group-hover:scale-x-100" />

                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F4A37] text-[#F4EEE0] transition-colors duration-300 group-hover:bg-[#C2693C]">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="rounded-full border border-[#5E7A5C]/40 bg-[#5E7A5C]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5E7A5C]">
                    {s.tag}
                  </span>
                </div>

                <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-[#1E3225]">
                  {s.name}
                </h3>

                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#3C4A3E]">
                  {s.desc}
                </p>

                <div className="mt-6 flex items-center gap-1.5 text-[13px] font-semibold text-[#C2693C]">
                  <span>Saiba mais</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
