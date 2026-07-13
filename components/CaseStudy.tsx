"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const caseData = {
  titulo: "Edifício Comercial Residencial",
  localizacao: "Zona Urbana — Lote 12m × 30m",
  area: "500 m²",
  pavimentos: "2 (Térreo comercial + Superior kitnets)",
  sistema: "Pré-fabricado de Concreto",
  prazoObra: "6 meses",
  economiaTempo: "40%",
  economiaCusto: "15%",
  reducaoResiduos: "85%",
  desafio: {
    titulo: "O Desafio",
    texto: "O incorporador adquiriu um terreno urbano de alto potencial, mas enfrentava um dilema clássico: o prazo apertado para iniciar a geração de receita. O método convencional estimava 14 meses de obra, comprometendo o fluxo de caixa do empreendimento. Além disso, o lote de 360 m² não comportava o canteiro de obras tradicional com estoques de areia, brita, formas e ferragens.",
  },
  solucao: {
    titulo: "A Solução",
    texto: "Optamos pelo sistema estrutural pré-fabricado de concreto com montagem a seco. Enquanto as fundações eram executadas no terreno, todos os pilares, vigas, lajes e painéis já estavam sendo produzidos em fábrica com controle tecnológico rigoroso. A montagem da estrutura completa levou apenas 12 dias — contra mais de 60 dias do método convencional.",
  },
  resultado: {
    titulo: "O Resultado",
    texto: "A estrutura foi entregue em 6 meses, antecipando em 8 meses o início das locações. O incorporador zerou os custos de aluguel de equipamentos de escoramento, reduziu drasticamente o desperdício de materiais e ainda obteve um desconto no seguro da obra devido ao menor risco de acidentes em canteiro enxuto.",
  },
};

const metricasChave = [
  { valor: "40%", label: "Tempo reduzido" },
  { valor: "8 meses", label: "Locação antecipada" },
  { valor: "15%", label: "Custo total menor" },
  { valor: "85%", label: "Menos resíduos" },
];

export default function CaseStudy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".case-reveal").forEach((item: any) => {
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
        {/* Cabeçalho */}
        <div className="case-reveal mb-16">
          <span className="mb-4 inline-block text-xs uppercase tracking-[0.25em] text-neutral-500">
            Case de Sucesso
          </span>
          <h2 className="text-4xl font-light tracking-tight md:text-5xl">
            Na prática,{" "}
            <span className="font-semibold text-white">funcionou assim</span>
          </h2>
        </div>

        {/* Grid principal: Info do projeto + Métricas */}
        <div className="case-reveal mb-16 grid gap-8 md:grid-cols-3">
          {/* Projeto */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-500">
              O Projeto
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-neutral-500">Edifício</p>
                <p className="font-medium">{caseData.titulo}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Área</p>
                <p className="font-medium">{caseData.area}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Local</p>
                <p className="font-medium">{caseData.localizacao}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Pavimentos</p>
                <p className="font-medium">{caseData.pavimentos}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Sistema</p>
                <p className="font-medium text-[#FF683D]">
                  {caseData.sistema}
                </p>
              </div>
            </div>
          </div>

          {/* Desafio + Solução + Resultado */}
          <div className="md:col-span-2 space-y-6">
            {[caseData.desafio, caseData.solucao, caseData.resultado].map(
              (item, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
                >
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-300">
                    {item.titulo}
                  </h4>
                  <p className="font-light leading-relaxed text-neutral-400">
                    {item.texto}
                  </p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Métricas de impacto */}
        <div className="case-reveal grid gap-6 border-t border-white/10 pt-12 md:grid-cols-4">
          {metricasChave.map((met, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
            >
              <p className="text-4xl font-bold text-[#FF683D] md:text-5xl">
                {met.valor}
              </p>
              <p className="mt-2 text-sm font-light text-neutral-400">
                {met.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
