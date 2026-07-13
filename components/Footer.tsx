"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050505] px-6 py-16 text-neutral-400 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          
          {/* Marca */}
          <div className="max-w-xs">
            <h4 className="mb-3 text-lg font-semibold text-white">
              Sua Marca
            </h4>
            <p className="text-sm font-light leading-relaxed">
              Estruturas pré-fabricadas de concreto que transformam prazos em
              faturamento para incorporadores.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12 md:grid-cols-3">
            <div>
              <h5 className="mb-4 text-xs uppercase tracking-widest text-white">
                Navegue
              </h5>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="transition-colors hover:text-white">Início</a></li>
                <li><a href="#" className="transition-colors hover:text-white">Comparativo</a></li>
                <li><a href="#" className="transition-colors hover:text-white">Processo</a></li>
                <li><a href="#" className="transition-colors hover:text-white">Cases</a></li>
              </ul>
            </div>
            <div>
              <h5 className="mb-4 text-xs uppercase tracking-widest text-white">
                Contato
              </h5>
              <ul className="space-y-3 text-sm">
                <li>contato@seudominio.com</li>
                <li>(11) 99999-9999</li>
                <li>Seg–Sex, 8h–18h</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h5 className="mb-4 text-xs uppercase tracking-widest text-white">
                Redes
              </h5>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="transition-colors hover:text-white">LinkedIn</a></li>
                <li><a href="#" className="transition-colors hover:text-white">Instagram</a></li>
                <li><a href="#" className="transition-colors hover:text-white">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Linha final */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs md:flex-row">
          <p>© 2025 Sua Marca. Todos os direitos reservados.</p>
          <p>Feito com 💪 por quem constrói o futuro.</p>
        </div>
      </div>
    </footer>
  );
}
