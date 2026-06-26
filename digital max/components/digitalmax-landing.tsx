"use client";

import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  MessageCircle,
  Send,
  X
} from "lucide-react";
import { FormEvent, useState } from "react";
import {
  authorityCards,
  benefits,
  faqs,
  heroSignals,
  navItems,
  packages,
  processSteps,
  results,
  services,
  siteConfig,
  stats
} from "@/config/site";

const whatsappUrl = (message = siteConfig.budgetMessage) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center"
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`section-heading ${align === "left" ? "text-left" : "text-center"}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

export function DigitalMaxLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formError, setFormError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nome = String(form.get("nome") || "").trim();
    const empresa = String(form.get("empresa") || "").trim();
    const telefone = String(form.get("telefone") || "").trim();
    const servico = String(form.get("servico") || "").trim();
    const mensagem = String(form.get("mensagem") || "").trim();

    if (!nome || !empresa || !telefone || !servico || !mensagem) {
      setFormError("Preencha todos os campos para gerar a mensagem no WhatsApp.");
      return;
    }

    setFormError("");
    const readyMessage = `Olá, sou ${nome}, da empresa ${empresa}. Tenho interesse em ${servico}. Meu WhatsApp é ${telefone}. Mensagem: ${mensagem}.`;
    window.location.href = whatsappUrl(readyMessage);
  }

  return (
    <main>
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Menu principal">
          <a href="#inicio" className="brand" aria-label="DIGITALMAX início">
            DIGITAL<span>MAX</span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Solicitar orçamento
            </a>
          </div>
          <button
            className="icon-button lg:hidden"
            type="button"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
        {isMenuOpen ? (
          <div className="mobile-menu lg:hidden">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="btn btn-gold w-full justify-center" href={whatsappUrl()} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Solicitar orçamento
            </a>
          </div>
        ) : null}
      </header>

      <section id="inicio" className="hero-section">
        <div className="hero-grid mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <div className="hero-copy reveal">
            <span className="eyebrow">{siteConfig.slogan}</span>
            <h1>{siteConfig.hero.title}</h1>
            <p className="hero-subtitle">{siteConfig.hero.subtitle}</p>
            <p className="hero-support">{siteConfig.hero.support}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noreferrer">
                Solicitar orçamento
                <ArrowRight size={18} />
              </a>
              <a className="btn btn-outline" href="#servicos">
                Conhecer serviços
              </a>
            </div>
            <div className="hero-signals" aria-label="Indicadores de atuação">
              {heroSignals.map((signal) => (
                <span key={signal}>
                  <Check size={15} />
                  {signal}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="image-shell">
              <Image
                src="/images/digitalmax-hero.png"
                alt="Mockup premium de tecnologia, IA e dashboards digitais"
                width={1200}
                height={900}
                priority
                className="hero-image"
              />
            </div>
            <div className="floating-card card-top">
              <span>Leads qualificados</span>
              <strong>+ estratégia</strong>
            </div>
            <div className="floating-card card-bottom">
              <span>Automação com IA</span>
              <strong>Atendimento inteligente</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section light-section" aria-labelledby="autoridade-title">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Autoridade digital"
            title="Sua empresa precisa mais do que estar na internet"
            subtitle="Hoje, estar online não é suficiente. Sua empresa precisa de posicionamento, estratégia, tecnologia e uma estrutura digital preparada para gerar oportunidades todos os dias."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {authorityCards.map((item) => {
              const Icon = item.icon;
              return (
                <article className="premium-card light-card reveal" key={item.title}>
                  <Icon className="card-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="servicos" className="section dark-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Serviços"
            title="Soluções digitais para empresas que querem crescer"
            subtitle="Da criação do site à automação do atendimento, estruturamos sua presença digital para gerar mais resultados."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="premium-card dark-card reveal" key={service.title}>
                  <Icon className="card-icon" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="processo" className="section light-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Processo"
            title="Como trabalhamos"
            subtitle="Um processo claro, estratégico e focado em resultado."
          />
          <div className="timeline mt-14">
            {processSteps.map((step, index) => (
              <article className="timeline-item reveal" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className="section dark-section">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div className="reveal">
            <SectionHeading align="left" eyebrow="Benefícios" title="Por que escolher a DIGITALMAX?" />
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300">
              Construímos uma base digital com design, tecnologia e estratégia para sua empresa parecer mais confiável, captar melhor e vender com mais clareza.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="benefits-grid reveal">
            {benefits.map((benefit) => (
              <div className="benefit-pill" key={benefit}>
                <Check size={16} />
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resultados" className="section light-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Resultados esperados"
            title="O que sua empresa pode conquistar"
            subtitle="Nosso foco é construir uma estrutura digital sólida para que sua empresa seja encontrada, gere confiança e converta mais oportunidades."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((result) => {
              const Icon = result.icon;
              return (
                <article className="result-card reveal" key={result.title}>
                  <Icon className="card-icon" />
                  <h3>{result.title}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Soluções"
            title="Escolha a estrutura ideal para seu momento"
            subtitle="Sem preço fixo: cada proposta é ajustada ao objetivo, porte e prioridade da sua empresa."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((pack) => (
              <article className={`package-card reveal ${pack.featured ? "featured" : ""}`} key={pack.name}>
                <div className="flex items-center justify-between gap-4">
                  <h3>{pack.name}</h3>
                  <span>{pack.label}</span>
                </div>
                <p>{pack.description}</p>
                <ul>
                  {pack.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a className={pack.featured ? "btn btn-gold" : "btn btn-outline"} href={whatsappUrl()} target="_blank" rel="noreferrer">
                  Solicitar orçamento
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8 reveal">
          <span className="eyebrow">Próximo passo</span>
          <h2>Vamos transformar sua presença digital em uma máquina de vendas?</h2>
          <p>
            Fale agora com a DIGITALMAX e descubra como podemos ajudar sua empresa a crescer com tecnologia, inteligência artificial e estratégia.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noreferrer">
              Solicitar orçamento pelo WhatsApp
              <ArrowRight size={18} />
            </a>
            <a className="btn btn-outline" href="#servicos">
              Ver serviços
            </a>
          </div>
        </div>
      </section>

      <section id="contato" className="section light-section">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-8">
          <div className="reveal">
            <SectionHeading align="left" eyebrow="Contato" title="Solicite uma proposta personalizada" />
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Envie seus dados e abriremos uma conversa no WhatsApp com uma mensagem pronta para acelerar o atendimento.
            </p>
            <div className="contact-list">
              <a href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noreferrer">@{siteConfig.instagram}</a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp: +{siteConfig.whatsapp}</a>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label>
                Nome
                <input name="nome" type="text" placeholder="Seu nome" />
              </label>
              <label>
                Empresa
                <input name="empresa" type="text" placeholder="Nome da empresa" />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label>
                Telefone/WhatsApp
                <input name="telefone" type="tel" placeholder="(00) 00000-0000" />
              </label>
              <label>
                Serviço de interesse
                <select name="servico" defaultValue="">
                  <option value="" disabled>
                    Selecione
                  </option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Mensagem
              <textarea name="mensagem" rows={5} placeholder="Conte rapidamente o que sua empresa precisa" />
            </label>
            {formError ? <p className="form-error">{formError}</p> : null}
            <button className="btn btn-gold justify-center" type="submit">
              <Send size={18} />
              Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="section dark-section">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Perguntas frequentes" />
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details className="faq-item reveal" key={faq.question}>
                <summary>
                  {faq.question}
                  <ChevronDown size={20} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <a href="#inicio" className="brand">
              DIGITAL<span>MAX</span>
            </a>
            <p className="mt-5 max-w-md text-zinc-400">
              A DIGITALMAX ajuda empresas a crescerem com sites profissionais, inteligência artificial, automações e estratégias digitais focadas em resultado.
            </p>
          </div>
          <div>
            <h3>Links rápidos</h3>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div>
            <h3>Serviços</h3>
            {services.slice(0, 5).map((service) => (
              <a key={service.title} href="#servicos">
                {service.title}
              </a>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 py-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© 2026 DIGITALMAX. Todos os direitos reservados.</span>
          <span>{siteConfig.email}</span>
        </div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chamar DIGITALMAX no WhatsApp">
        <MessageCircle size={24} />
      </a>
    </main>
  );
}
