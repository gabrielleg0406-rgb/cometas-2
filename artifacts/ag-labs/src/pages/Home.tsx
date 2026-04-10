import { useEffect, useRef } from 'react';
import AuroraBackground from '@/components/AuroraBackground';

const pillars = [
  {
    icon: '🧩',
    title: 'Infraestrutura de IA',
    items: ['Arquitetura', 'Banco de dados', 'Orquestração'],
  },
  {
    icon: '🤖',
    title: 'Agentes Inteligentes',
    items: ['Atendimento', 'Vendas', 'Suporte'],
  },
  {
    icon: '⚙️',
    title: 'Automação',
    items: ['Processos internos', 'Integração de sistemas'],
  },
  {
    icon: '📈',
    title: 'Produtos & SaaS',
    items: ['Barber PRO', 'APP AG LABS (media generativa)'],
  },
];

const steps = [
  {
    number: '01',
    title: 'Diagnóstico do negócio',
    description: 'Mapeamos os processos, gargalos e oportunidades do seu negócio para entender onde a IA pode gerar mais impacto.',
  },
  {
    number: '02',
    title: 'Arquitetura da solução',
    description: 'Desenhamos a solução ideal: agentes, automações, integrações e infraestrutura sob medida para seus objetivos.',
  },
  {
    number: '03',
    title: 'Implementação',
    description: 'Construímos e integramos a solução no seu ambiente com agilidade, qualidade e total transparência.',
  },
  {
    number: '04',
    title: 'Operação e evolução',
    description: 'Acompanhamos a operação, medimos resultados e evoluímos continuamente para maximizar o retorno.',
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="scroll-reveal">
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <AuroraBackground />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <span className="font-heading font-bold text-sm text-white">AG</span>
            </div>
            <span className="font-heading font-semibold text-lg text-white tracking-tight">AG LABS</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Serviços', 'Como funciona', 'Produtos'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#contato"
            className="primary-button px-5 py-2.5 rounded-lg text-sm font-semibold font-heading text-white"
            data-testid="nav-cta"
          >
            Falar com especialista
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="float-animation">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 text-xs font-medium text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Agência especializada em IA para empresas
            </div>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
              Sistemas de IA que{' '}
              <span className="gradient-text block">automatizam, escalam</span>
              <span className="text-white">e operam negócios</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              Automações, agentes inteligentes, SaaS e sistemas sob medida para empresas que querem crescer com eficiência.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#contato"
                className="primary-button px-8 py-3.5 rounded-xl font-heading font-semibold text-white text-sm min-w-[200px] text-center"
                data-testid="hero-cta-primary"
              >
                Começar agora
              </a>
              <a
                href="#como-funciona"
                className="glass-button px-8 py-3.5 rounded-xl font-heading font-semibold text-foreground text-sm min-w-[200px] text-center"
                data-testid="hero-cta-secondary"
              >
                Como funciona
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 pt-8 border-t border-border/40 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '50+', label: 'Projetos entregues' },
              { value: '3x', label: 'Eficiência média' },
              { value: '24/7', label: 'Agentes operando' },
            ].map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label}`}>
                <div className="font-heading text-3xl font-bold gradient-text-blue mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars / Services */}
      <section id="serviços" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-xs font-medium text-blue-400">
                Nossos serviços
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                Construímos a <span className="gradient-text">infraestrutura de IA</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                por trás de empresas modernas
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, index) => (
              <RevealSection key={pillar.title} delay={index * 100}>
                <div
                  className="glass-card rounded-2xl p-6 h-full hover:border-blue-500/20 transition-all duration-300 group glow-blue hover:scale-[1.02]"
                  data-testid={`pillar-${index}`}
                >
                  <div className="pillar-icon w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5">
                    {pillar.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-4">{pillar.title}</h3>
                  <ul className="space-y-2">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="como-funciona" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-xs font-medium text-violet-400">
                Processo
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                Como <span className="gradient-text">funciona</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Um processo claro e estruturado para entregar resultados reais
              </p>
            </div>
          </RevealSection>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-500/20 via-violet-500/40 to-blue-500/20" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <RevealSection key={step.number} delay={index * 120}>
                  <div className="glass-card rounded-2xl p-6 text-center relative" data-testid={`step-${index}`}>
                    <div className="w-10 h-10 rounded-full glass-card border border-blue-500/30 flex items-center justify-center mx-auto mb-5">
                      <span className="font-heading font-bold text-sm step-number">{step.number}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="produtos" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-xs font-medium text-green-400">
                Produtos & SaaS
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                Nossas <span className="gradient-text">soluções próprias</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Produtos construídos com nossa própria infraestrutura de IA
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RevealSection delay={0}>
              <div className="glass-card rounded-2xl p-8 h-full hover:border-blue-500/20 transition-all duration-300 hover:scale-[1.01]" data-testid="product-barber">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/20 flex items-center justify-center text-3xl mb-6">
                  ✂️
                </div>
                <div className="skill-badge inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs text-blue-400 mb-4">
                  SaaS
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-3">Barber PRO</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Sistema completo de gestão para barbearias com agendamento inteligente, CRM de clientes, controle financeiro e atendimento automatizado via IA.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Agendamento IA', 'CRM', 'Financeiro', 'Atendimento auto'].map((tag) => (
                    <span key={tag} className="skill-badge px-3 py-1 rounded-full text-xs text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            </RevealSection>

            <RevealSection delay={100}>
              <div className="glass-card rounded-2xl p-8 h-full hover:border-violet-500/20 transition-all duration-300 hover:scale-[1.01]" data-testid="product-app">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 border border-violet-500/20 flex items-center justify-center text-3xl mb-6">
                  🎨
                </div>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs text-violet-400 mb-4" style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  App
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-3">APP AG LABS</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Plataforma de media generativa powered by IA. Criação de imagens, vídeos e conteúdo visual em escala para empresas modernas.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Geração de imagens', 'Vídeo IA', 'Conteúdo em escala', 'API'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs text-muted-foreground" style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contato" className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <RevealSection>
            <div className="glass-card rounded-3xl p-12 text-center glow-blue">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 text-xs font-medium text-blue-400">
                Vamos conversar
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                Pronto para operar com{' '}
                <span className="gradient-text">inteligência artificial?</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
                Fale com nosso time e descubra como a IA pode transformar a operação da sua empresa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:contato@aglabs.ai"
                  className="primary-button px-10 py-4 rounded-xl font-heading font-semibold text-white text-base"
                  data-testid="cta-email"
                >
                  Falar com especialista
                </a>
                <a
                  href="https://wa.me/5511999999999"
                  className="glass-button px-10 py-4 rounded-xl font-heading font-semibold text-foreground text-base"
                  data-testid="cta-whatsapp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/40 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <span className="font-heading font-bold text-xs text-white">AG</span>
            </div>
            <span className="font-heading font-semibold text-white">AG LABS</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 AG LABS. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            contato@aglabs.ai
          </p>
        </div>
      </footer>
    </div>
  );
}
