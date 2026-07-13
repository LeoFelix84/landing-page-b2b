"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const faqs = [
  {
    pergunta: "A estrutura pré-fabricada é mais cara?",
    resposta:
      "Se você comparar apenas o preço do metro cúbico do concreto, sim. No entanto, ao zerar o custo com formas, escoramentos, reduzir a mão de obra em 70% e antecipar seu faturamento em meses, o Custo Global da obra cai, em média, 15%. Além do custo ser 100% previsível.",
  },
  {
    pergunta: "E se eu quiser customizar o projeto arquitetônico?",
    resposta:
      "Total flexibilidade. Não vendemos 'prédios de prateleira'. Nossa engenharia mapeia o seu projeto arquitetônico e fabrica as peças sob medida para que ele mantenha a estética original, mas com os ganhos da montagem industrializada.",
  },
  {
    pergunta: "Como fica a aprovação na prefeitura?",
    resposta:
      "O processo burocrático é exatamente o mesmo da construção convencional. Fornecemos as plantas estruturais detalhadas com as devidas ARTs, facilitando a aprovação nos órgãos competentes.",
  },
  {
    pergunta: "O sistema funciona em terrenos inclinados?",
    resposta:
      "Sim. A fundação é dimensionada para absorver o desnível do terreno. A partir das fundações estabilizadas, os pilares pré-fabricados sobem nivelados sem qualquer complicação estrutural.",
  },
  {
    pergunta: "Qual o mínimo de área ou unidades para viabilizar?",
    resposta:
      "Geralmente, empreendimentos a partir de 500m² ou múltiplos pavimentos (como edifícios comerciais, galpões e conjuntos de kitnets) já atingem o ponto excelente de ROI.",
  },
  {
    pergunta: "E se eu quiser alterar o projeto durante a obra?",
    resposta:
      "No pré-fabricado, as mudanças acontecem apenas na fase de engenharia. Após o start da fábrica, as peças não podem ser alteradas. Isso força uma disciplina que protege o incorporador contra o pior inimigo da rentabilidade: os aditivos no meio da obra.",
  },
  {
    pergunta: "Como é a durabilidade e manutenção a longo prazo?",
    resposta:
      "Superior à obra convencional. Por ser produzido em ambiente fabril com cura controlada, o concreto pré-fabricado possui menor porosidade e maior resistência, exigindo manutenção estrutural próxima de zero a longo prazo.",
  },
];

function FAQItem({ faq, isOpen, onClick }: { faq: any; isOpen: boolean; onClick: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(contentRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power3.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-white"
      >
        <span className={`text-xl font-light tracking-wide md:text-2xl ${isOpen ? "text-[#FF683D]" : "text-white"}`}>
          {faq.pergunta}
        </span>
        <div
          className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </button>

      <div ref={contentRef} className="h-0 overflow-hidden opacity-0">
        <p className="pb-8 font-light leading-relaxed text-neutral-400 md:text-lg md:pr-12">
          {faq.resposta}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-reveal",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#050505] px-6 py-24 text-white md:px-12 lg:px-24 lg:py-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:gap-24">
        
        <div className="faq-reveal lg:sticky lg:top-32 lg:h-fit lg:w-1/3">
          <span className="mb-4 inline-block text-xs uppercase tracking-[0.25em] text-neutral-500">
            Transparência
          </span>
          <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl">
            Tirando o <br />
            <span className="font-semibold text-white">Risco da Mesa</span>
          </h2>
          <p className="font-light text-neutral-400">
            Mudar a forma de construir gera dúvidas. Aqui respondemos diretamente o que nossos clientes costumam perguntar antes de fecharem negócio.
          </p>
        </div>

        <div className="faq-reveal lg:w-2/3">
          <div className="border-t border-white/10">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={activeIndex === index}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
