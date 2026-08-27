import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  MapPin,
  Camera,
  Clock,
  ArrowRight,
  Leaf,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5512982252022";
const PHONE_DISPLAY = "(12) 98225-2022";
const FACEBOOK_URL = "https://www.facebook.com/1595809503777922";

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#1E3225] py-24 text-[#F4EEE0] sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[#5E7A5C]/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#C2693C]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
          {/* Left — final CTA */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#D9A679]"
            >
              Vamos cuidar do seu pet
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[3.2rem] md:text-[3.6rem]"
            >
              Que tal a sua história ser a{" "}
              <span className="italic text-[#D9A679]">próxima</span>?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F4EEE0]/80"
            >
              Agende um horário, tire suas dúvidas ou venha conhecer o espaço.
              O primeiro passo para o seu animal florescer começa com uma
              conversa simples.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 flex flex-col gap-4"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-full bg-[#C2693C] px-6 py-4 text-white shadow-[0_18px_40px_-16px_rgba(194,105,60,0.9)] transition-all duration-300 hover:bg-[#A4542C]"
              >
                <span className="flex items-center gap-3 text-[15px] font-semibold">
                  <MessageCircle size={20} />
                  Agendar pelo WhatsApp
                </span>
                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="tel:+5512982252022"
                className="group flex items-center justify-between gap-4 rounded-full border-2 border-[#D9A679]/50 bg-white/5 px-6 py-4 text-[#F4EEE0] backdrop-blur-sm transition-all duration-300 hover:border-[#D9A679] hover:bg-white/10"
              >
                <span className="flex items-center gap-3 text-[15px] font-semibold">
                  <Phone size={18} className="text-[#D9A679]" />
                  Ligar: {PHONE_DISPLAY}
                </span>
                <ArrowRight
                  size={20}
                  className="text-[#D9A679] transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </div>

          {/* Right — info cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: MapPin,
                label: "Onde estamos",
                value: "São José dos Campos — São Paulo",
                hint: "Endereço completo confirmado no momento do agendamento.",
              },
              {
                icon: Phone,
                label: "Telefone & WhatsApp",
                value: PHONE_DISPLAY,
                hint: "Atendimento por mensagem ou chamada.",
              },
              {
                icon: Clock,
                label: "Atendimento",
                value: "Por hora marcada",
                hint: "Sem fila, sem pressa. Combinamos o melhor horário para você.",
              },
              {
                icon: Camera,
                label: "Redes sociais",
                value: "Facebook Floradas Pet Shop",
                hint: "Acompanhe novidades, dicas e bastidores.",
                href: FACEBOOK_URL,
              },
            ].map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D9A679]/40 bg-[#D9A679]/10 text-[#D9A679]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4EEE0]/55">
                      {c.label}
                    </p>
                    <p className="mt-1 font-display text-[1.15rem] font-semibold leading-tight text-[#F4EEE0]">
                      {c.value}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#F4EEE0]/65">
                      {c.hint}
                    </p>
                  </div>
                </>
              );
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className={
                    c.href
                      ? "block rounded-2xl border border-[#3C5A45] bg-[#243027]/60 p-5 backdrop-blur-sm transition-colors hover:border-[#D9A679]/60"
                      : "flex items-start gap-4 rounded-2xl border border-[#3C5A45] bg-[#243027]/60 p-5 backdrop-blur-sm"
                  }
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex items-center gap-3 rounded-2xl border border-dashed border-[#D9A679]/40 p-5 text-[#F4EEE0]/80"
            >
              <Leaf size={20} className="shrink-0 text-[#D9A679]" />
              <p className="font-display text-[15px] italic leading-snug">
                Cuidar é cultivar. Vamos cultivar o bem-estar do seu animal
                juntos.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
