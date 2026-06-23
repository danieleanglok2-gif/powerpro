import { useState } from "react";
import { Zap, Shield, Clock, Phone, ChevronRight, Menu, X, CheckCircle, Star, ArrowRight, Home, Building2, Factory } from "lucide-react";
import logoBg from "@/imports/logo_page-0001.jpg";
import imgResidencial from "@/imports/WhatsApp_Image_2026-06-22_at_17.49.57.jpeg";
import imgComercial from "@/imports/WhatsApp_Image_2026-06-22_at_17.50.12.jpeg";
import imgIndustrial from "@/imports/WhatsApp_Image_2026-06-22_at_17.50.06.jpeg";
import imgProfissional from "@/imports/WhatsApp_Image_2026-06-22_at_17.49.58.jpeg";

const NAV_LINKS = ["Serviços", "Projetos", "Sobre", "Contato"];

const SERVICES = [
  {
    icon: Home,
    title: "Residencial",
    desc: "Instalações, reformas e manutenção elétrica para casas, apartamentos e condomínios dentro das normas ABNT NBR 5410.",
  },
  {
    icon: Building2,
    title: "Comercial",
    desc: "Projetos elétricos para escritórios, lojas, restaurantes e galpões com eficiência energética e segurança total.",
  },
  {
    icon: Factory,
    title: "Industrial",
    desc: "Adequação NR-10, painéis de controle, automação e infraestrutura elétrica para plantas industriais de qualquer porte.",
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Segurança",
    desc: "Todos os serviços seguem as normas ABNT e NR-10. Materiais homologados e ART emitida em cada projeto.",
  },
  {
    icon: Star,
    title: "Qualidade",
    desc: "Equipe técnica certificada, materiais de primeira linha e inspeção rigorosa antes de cada entrega.",
  },
  {
    icon: Clock,
    title: "Agilidade",
    desc: "Orçamento em 24h e execução no prazo combinado. Comprometimento do início ao fim da obra.",
  },
];

const STATS = [
  { value: "800+", label: "Projetos Concluídos" },
  { value: "98%", label: "Satisfação dos Clientes" },
  { value: "3", label: "Segmentos Atendidos" },
];

const PROJECTS = [
  {
    img: imgResidencial,
    category: "Residencial",
    title: "Instalação de Iluminação Externa",
    desc: "Instalação e troca de luminárias em área externa residencial com segurança e acabamento profissional.",
  },
  {
    img: imgComercial,
    category: "Comercial",
    title: "Quadro Elétrico com Proteção DPS",
    desc: "Montagem de quadro de distribuição com disjuntores Steck e protetor contra surtos.",
  },
  {
    img: imgIndustrial,
    category: "Industrial",
    title: "Painel de Distribuição Embutido",
    desc: "Instalação de painel elétrico embutido com eletrodutos corrugados e organização de circuitos.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ricardo Mendes",
    role: "Diretor de Obras — Construtora Ômega",
    stars: 5,
    text: "Equipe técnica excelente. Entregaram o projeto 3 dias antes do prazo e dentro do orçamento. Parceria de longa data.",
  },
  {
    name: "Ana Paula Ferreira",
    role: "Gerente Predial — Edifício Atlântico",
    stars: 5,
    text: "Resolveram uma emergência às 2h da manhã sem nenhuma burocracia. Profissionalismo exemplar.",
  },
  {
    name: "Carlos Eduardo Lima",
    role: "Proprietário — Restaurante Cais",
    stars: 5,
    text: "Desde a instalação do sistema trifásico até o quadro geral, tudo perfeito. Recomendo sem hesitar.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Todos");

  const tabs = ["Todos", "Residencial", "Comercial", "Industrial"];

  const filtered =
    activeTab === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <div
      className="bg-background text-foreground min-h-screen overflow-x-hidden"
      style={{ fontFamily: "'Barlow', sans-serif" }}
    >
      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src={logoBg} alt="Power Pro" className="w-9 h-9 object-contain rounded-sm" />
            <span
              className="text-lg tracking-tight text-foreground"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.04em" }}
            >
              POWER PRO
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150 tracking-wide uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "0.8rem" }}
              >
                {l}
              </a>
            ))}
            <a
              href="tel:+5511970221711"
              className="bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-yellow-400 transition-colors duration-150 flex items-center gap-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.06em", fontSize: "0.85rem" }}
            >
              <Phone size={13} />
              (11) 97022-1711
            </a>
          </nav>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="text-sm text-muted-foreground hover:text-foreground uppercase tracking-widest" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative pt-16 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-end">
          <img
            src={logoBg}
            alt="Power Pro — Energia que Ilumina"
            className="h-full w-auto max-w-none opacity-30 object-contain"
            style={{ maxHeight: "100%", right: 0, position: "absolute" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-primary" />
              
            </div>

            <h1
              className="text-foreground leading-none mb-6"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(3rem, 8vw, 6rem)",
                letterSpacing: "-0.01em",
                lineHeight: 0.95,
              }}
            >
              ENERGIA QUE{" "}
              <span className="text-primary">ILUMINA</span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
              Serviços elétricos residenciais, comerciais e industriais com
              segurança, qualidade e agilidade que o seu projeto merece.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
  href="https://wa.me/5511970221711"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-primary text-primary-foreground px-8 py-4 font-semibold hover:bg-primary/90 transition-colors duration-150 inline-flex items-center gap-2"
>
  SOLICITAR ORÇAMENTO
  <ArrowRight size={16} />
</a>
              >
                VER PROJETOS
              </button>
            </div>

            <div className="flex items-center gap-6 mt-10">
              {[
                "Norma ABNT NBR 5410",
                "NR-10 Certificado",
                "Laudo Técnico Incluso",
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-primary flex-shrink-0" />
                  <span className="text-xs text-muted-foreground">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-primary py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center md:text-left">
              <div
                className="text-primary-foreground leading-none mb-1 text-center"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "2.4rem" }}
              >
                {value}
              </div>
              <div className="text-primary-foreground/70 text-sm font-medium uppercase tracking-wider"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "0.75rem" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                O que fazemos
              </span>
            </div>
            <h2
              className="text-foreground leading-none"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.95 }}
            >
              SOLUÇÕES ELÉTRICAS COMPLETAS
            </h2>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed self-end">
            Da planta ao comissionamento, atendemos todas as fases de uma obra
            elétrica com equipe própria, materiais de primeira linha e
            documentação técnica completa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border mt-16">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-card p-8 group hover:bg-secondary transition-colors duration-200 cursor-pointer"
            >
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors duration-200">
                <Icon size={20} className="text-primary group-hover:text-primary-foreground transition-colors duration-200" />
              </div>
              <h3
                className="text-foreground mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.15rem", letterSpacing: "0.02em" }}
              >
                {title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              <div className="mt-6 flex items-center gap-1 text-primary text-xs font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
              >
                Saiba mais <ChevronRight size={12} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8 bg-primary-foreground/40" />
            <span className="text-primary-foreground/70 text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
              Nossos pilares
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-primary-foreground/10">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-primary p-10">
                <Icon size={32} className="text-primary-foreground mb-6" strokeWidth={1.5} />
                <h3
                  className="text-primary-foreground mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "2rem", letterSpacing: "-0.01em", lineHeight: 1 }}
                >
                  {title.toUpperCase()}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                  Portfólio
                </span>
              </div>
              <h2
                className="text-foreground leading-none"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.95 }}
              >
                PROJETOS EXECUTADOS
              </h2>
            </div>
            <div className="flex gap-1 flex-wrap">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-4 py-2 text-xs uppercase tracking-widest transition-colors duration-150 ${
                    activeTab === t
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {(filtered.length > 0 ? filtered : PROJECTS).map(({ img, category, title, desc }) => (
              <div key={title} className="group relative bg-background overflow-hidden">
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={img}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <span
                    className="text-primary text-xs uppercase tracking-widest mb-2 inline-block"
                    style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}
                  >
                    {category}
                  </span>
                  <h3
                    className="text-foreground mb-2"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.1rem" }}
                  >
                    {title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US — split image + content */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border">
          <div className="relative min-h-[480px] bg-muted">
            <img
              src={imgProfissional}
              alt="Profissional Power Pro em serviço"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          <div className="p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                Por que a Voltex
              </span>
            </div>
            <h2
              className="text-foreground mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 0.95 }}
            >
              SEGURANÇA É O NOSSO ÚNICO PRODUTO
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Cada instalação passa por testes de isolamento, aterramento e
              proteção antes da entrega. Trabalhamos com materiais homologados
              pelo INMETRO e profissionais com registro no CREA.
            </p>
            <div className="space-y-4">
              {[
                "Eletricistas com NR-10 e NR-35 ativos",
                "ART emitida para todos os serviços",
                "Seguro de responsabilidade civil incluso",
                "Materiais homologados pelo INMETRO",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-primary flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={12} className="text-primary-foreground" />
                  </div>
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
              Depoimentos
            </span>
          </div>
          <h2
            className="text-foreground mb-14"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.95 }}
          >
            O QUE DIZEM NOSSOS CLIENTES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {TESTIMONIALS.map(({ name, role, stars, text }) => (
              <div key={name} className="bg-background p-8">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-foreground text-base leading-relaxed mb-8 italic">
                  "{text}"
                </p>
                <div>
                  <div className="text-foreground font-semibold text-sm">{name}</div>
                  <div className="text-muted-foreground text-xs mt-0.5">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-primary-foreground leading-none mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 0.95 }}
            >
              PRONTO PARA COMEÇAR?
            </h2>
            <p className="text-primary-foreground/70 text-lg">
              Orçamento gratuito em até 24 horas. Sem compromisso.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              className="bg-primary-foreground text-primary px-8 py-4 font-bold hover:bg-white/90 transition-colors duration-150 flex items-center gap-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.06em", fontSize: "1rem" }}
            >
              SOLICITAR ORÇAMENTO
              <ArrowRight size={16} />
            </button>
            <a
              href="tel:+5511970221711"
              className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 font-bold hover:bg-primary-foreground hover:text-primary transition-colors duration-150 flex items-center gap-2 justify-center"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.06em", fontSize: "1rem" }}
            >
              <Phone size={16} />
              (11) 97022-1711
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img src={logoBg} alt="Power Pro" className="w-9 h-9 object-contain rounded-sm" />
                <span
                  className="text-lg text-foreground"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.04em" }}
                >
                  POWER PRO
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Energia que Ilumina. Serviços residenciais, comerciais e
                industriais com segurança, qualidade e agilidade.
              </p>
            </div>

            <div>
              <h4
                className="text-foreground mb-4 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
              >
                Serviços
              </h4>
              {["Instalações Residenciais", "Instalações Comerciais", "Manutenção Industrial", "Laudos e ARTs", "Emergências 24h"].map((s) => (
                <a key={s} href="#" className="block text-muted-foreground hover:text-primary text-sm mb-2 transition-colors duration-150">
                  {s}
                </a>
              ))}
            </div>

            <div>
              <h4
                className="text-foreground mb-4 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
              >
                Contato
              </h4>
              <div className="space-y-2 text-muted-foreground text-sm">
                <p>(11) 97022-1711</p>
                <p>Powerproeletricainteligente@gmail.com</p>
                <p><br />Atendimento em toda a Grande São Paulo
Orçamentos rápidos via WhatsApp</p>
                <p
                  className="text-xs mt-4 uppercase tracking-widest text-muted-foreground/60"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Seg–Sab 07h–18h<br />Sáb 08h–14h
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-muted-foreground text-xs">
              © 2024 Power PRO. Todos os direitos reservados.
            </span>
            <span
              className="text-muted-foreground/40 text-xs"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              CREA-SP 123.456/D
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
