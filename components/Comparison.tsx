"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ─── DADOS (EDITAR DEPOIS) ───

const depoimentos = [
  {
    metrica: "Em dias, não meses",
    subtitulo: "Montagem da estrutura principal",
    texto: "Trabalhar com a estrutura industrializada significou transformar nosso maior gargalo em solução. Liberamos o cronograma e antecipamos nossas vendas.",
    autor: "João Silva",
    cargo: "Diretor de Engenharia, Construtora Alfa",
  },
  {
    metrica: "Risco 0",
    subtitulo: "Previsibilidade de orçamento",
    texto: "A maior dor do incorporador é o aditivo contratual surpresa. Com o sistema pré-fabricado, a precisão milimétrica garantiu o custo cravado do início ao fim.",
    autor: "Carlos Mendes",
    cargo: "Sócio-Diretor, Mendes Incorporações",
  },
];

const tabela = [
  {
    fase: "Canteiro & Logística",
    convencional: { label: "Estoque", valor: "Caótico e volumoso" },
    prefab: { label: "Estoque", valor: "Just-in-Time" },
    resultado: { label: "Área livre", valor: "+80% de espaço útil" },
  },
  {
    fase: "Fundações & Locação",
    convencional: { label: "Riscos", valor: "Clima / Chuva / Erros" },
    prefab: { label: "Riscos", valor: "Isolados e precisos" },
    resultado: { label: "Previsibilidade", valor: "Cronograma exato" },
  },
  {
    fase: "Estrutura & Lajes",
    convencional: { label: "Cura do concreto", valor: "Semanas parado" },
    prefab: { label: "Montagem a seco", valor: "Imediata" },
    resultado: { label: "Tempo ganho", valor: "40% mais rápido" },
  },
  {
    fase: "Fechamento & Cobertura",
    convencional: { label: "Desperdício", valor: "Média de 25%" },
    prefab: { label: "Desperdício", valor: "Abaixo de 5%" },
    resultado: { label: "Economia", valor: "Corte drástico de custos" },
  },
];

const metricasAutoridade = [
  {
    dado: "500k+",
    descricao: "Metros quadrados entregues e validados em projetos de alto padrão.",
  },
  {
    dado: "15+",
    descricao: "Anos de mercado transformando a engenharia de ponta a ponta.",
  },
  {
    dado: "100%",
    descricao: "Das obras finalizadas rigorosamente dentro do orçamento contratado.",
  },
];

export default function Comparison() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-item").forEach((item: any) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black px-6 py-24 text-white md:px-12 lg:px-24 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* TÍTULO DA SEÇÃO */}
        <div className="reveal-item mb-16">
          <span className="mb-4 inline-block text-xs uppercase tracking-[0.25em] text-neutral-500">
            Prova dos Números
          </span>
          <h2 className="text-4xl font-light tracking-tight md:text-5xl">
            Onde o Pré-fabricado{" "}
            <span className="font-semibold text-white">ganha de lavada</span>
          </h2>
        </div>

        {/* PARTE 1: CARDS DE IMPACTO */}
        <div className="reveal-item mb-24 grid gap-8 md:grid-cols-2 lg:gap-12">
          {depoimentos.map((dep, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:bg-white/[0.05]"
            >
              <div>
                <h3 className="mb-2 text-4xl font-bold tracking-tight text-[#FF683D] lg:text-5xl">
                  {dep.metrica}
                </h3>
                <p className="mb-8 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  {dep.subtitulo}
                </p>
                <p className="text-lg font-light leading-relaxed text-neutral-200 md:text-xl">
                  &ldquo;{dep.texto}&rdquo;
                </p>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-800 text-sm font-bold text-neutral-400">
                  {i === 0 ? "JS" : "CM"}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{dep.autor}</p>
                  <p className="text-sm text-neutral-400">{dep.cargo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PARTE 2: TABELA COMPARATIVA */}
        <div className="reveal-item mb-32">
          {/* Cabeçalho */}
          <div className="mb-4 hidden border-b border-white/20 pb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500 md:flex">
            <div className="w-1/4">Etapa da Obra</div>
            <div className="w-1/4">Convencional</div>
            <div className="w-1/4 text-white">Pré-Fabricada</div>
            <div className="w-1/4 text-[#FF683D]">Resultado</div>
          </div>

          {/* Linhas */}
          <div className="flex flex-col">
            {tabela.map((linha, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] md:flex-row md:items-center md:gap-0 lg:py-8"
              >
                <div className="w-full font-medium text-white md:w-1/4">
                  {linha.fase}
                </div>
                <div className="flex w-full gap-4 md:w-3/4 md:gap-0">
                  <div className="w-1/3 md:w-1/3">
                    <p className="text-xs uppercase text-neutral-500">
                      {linha.convencional.label}
                    </p>
                    <p className="text-base font-light text-neutral-400">
                      {linha.convencional.valor}
                    </p>
                  </div>
                  <div className="w-1/3 md:w-1/3">
                    <p className="text-xs uppercase text-neutral-300">
                      {linha.prefab.label}
                    </p>
                    <p className="text-base font-medium text-white">
                      {linha.prefab.valor}
                    </p>
                  </div>
                  <div className="w-1/3 md:w-1/3">
                    <p className="text-xs uppercase text-[#FF683D]/70">
                      {linha.resultado.label}
                    </p>
                    <p className="text-base font-semibold text-[#FF683D]">
                      {linha.resultado.valor}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PARTE 3: MÉTRICAS DE AUTORIDADE */}
        <div className="reveal-item grid gap-12 border-t border-white/20 pt-16 md:grid-cols-3">
          {metricasAutoridade.map((met, i) => (
            <div key={i} className="flex flex-col">
              <h4 className="mb-3 text-5xl font-light tracking-tighter text-white lg:text-6xl">
                {met.dado}
              </h4>
              <p className="font-light leading-relaxed text-neutral-400">
                {met.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
