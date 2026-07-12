"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cards = [
  {
    id: "01",
    metric: "-65%",
    label: "Tempo de Obra",
    quote: "Esqueça 18 meses de canteiro. Com peças industrializadas, o vão é liberado no mesmo dia. Prédio faturando meses antes significa ROI antecipado para o incorporador.",
    author: "Logística & Cronograma",
    role: "Lote 12×30m otimizado",
  },
  {
    id: "02",
    metric: "-85%",
    label: "Desperdício de Material",
    quote: "Sem pilhas de areia, brita ou formas perdidas ocupando o terreno. O modelo Just-in-Time traz a peça na hora exata da montagem, eliminando o caos do sistema in-loco.",
    author: "Canteiro Enxuto",
    role: "Fundações e Estrutura",
  },
  {
    id: "03",
    metric: "100%",
    label: "Custo Fechado",
    quote: "Chega de aditivos surpresas por chuvas ou erros humanos. Paredes com encaixe milimétrico garantem que seu planejamento inicial seja exatamente o valor final da obra.",
    author: "Previsibilidade Financeira",
    role: "Fechamento e Cobertura",
  },
];

export default function Comparison() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      // Scroll horizontal preso na tela (1 dobra)
      gsap.to(slider, {
        x: () => -(slider.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + slider.scrollWidth,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 h-screen w-full overflow-hidden rounded-t-3xl bg-[#F7F6F5] text-neutral-900 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
    >
      {/* Título fixo no canto */}
      <div className="pointer-events-none absolute left-8 top-8 z-30 md:left-12 md:top-12">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
          In-loco vs Pré-fabricada
        </p>
      </div>

      {/* Slider horizontal */}
      <div
        ref={sliderRef}
        className="flex h-full w-[300vw] items-center px-8 md:px-16 lg:px-24"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex w-screen flex-col items-center justify-center gap-8 pr-8 md:flex-row md:pr-16 lg:pr-32"
          >
            {/* Lado esquerdo — métrica grande */}
            <div className="flex w-full flex-col justify-center md:w-1/2">
              <h3 className="text-7xl font-light tracking-tighter md:text-9xl">
                {card.metric}
              </h3>
              <p className="mt-2 text-lg font-light text-neutral-500 md:text-2xl">
                {card.label}
              </p>
            </div>

            {/* Lado direito — quote + autor */}
            <div className="flex w-full flex-col justify-center border-t border-neutral-300/50 pt-8 md:w-1/2 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <p className="text-xl font-light italic leading-relaxed text-neutral-800 md:text-3xl">
                <span className="font-serif text-[#FF683D]">"</span>
                {card.quote}
                <span className="font-serif text-[#FF683D]">"</span>
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-sm font-bold text-neutral-600">
                  {card.id}
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    {card.author}
                  </p>
                  <p className="text-sm text-neutral-500">{card.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
