import React from 'react';

// Landing Page: PRONAMPE para CNPJ
// JM ENTERPRISE SOLUTIONS - Elegant template

export default function LandingPRONAMPE() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-slate-800 to-yellow-500 flex items-center justify-center text-white font-bold text-lg">JM</div>
            <div>
              <div className="text-lg font-semibold">JM ENTERPRISE SOLUTIONS</div>
              <div className="text-sm text-gray-500">Crédito empresarial — PRONAMPE para CNPJ</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#como-funciona" className="hover:text-slate-700">Como Funciona</a>
            <a href="#beneficios" className="hover:text-slate-700">Benefícios</a>
            <a href="#simule" className="hover:text-slate-700">Simule</a>
            <a href="#contato" className="px-4 py-2 rounded-md bg-slate-900 text-white">Solicitar Agora</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <section>
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">Crédito PRONAMPE rápido e confiável para o seu CNPJ</h1>
          <p className="mt-4 text-gray-600 text-lg">Taxas competitivas, aprovação simplificada e estrutura pensada para micro e pequenas empresas. A JM Enterprise Solutions entrega capital de giro quando sua empresa mais precisa.</p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <li className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-slate-900 text-white flex items-center justify-center font-semibold">✓</div>
              <div>
                <div className="font-medium">Até 35% do faturamento</div>
                <div className="text-gray-500">Condições alinhadas ao PRONAMPE</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-yellow-500 text-slate-900 flex items-center justify-center font-semibold">⚡</div>
              <div>
                <div className="font-medium">Processo digital</div>
                <div className="text-gray-500">Envie documentos e acompanhe pelo WhatsApp</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-slate-900 text-white flex items-center justify-center font-semibold">🔒</div>
              <div>
                <div className="font-medium">Segurança e conformidade</div>
                <div className="text-gray-500">Análise seguindo regras do programa</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-yellow-500 text-slate-900 flex items-center justify-center font-semibold">💼</div>
              <div>
                <div className="font-medium">Atendimento especializado</div>
                <div className="text-gray-500">Consultoria para melhorar chance de aprovação</div>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex gap-4">
            <a href="#simule" className="inline-block px-6 py-3 rounded-md bg-slate-900 text-white font-semibold">Simule seu PRONAMPE</a>
            <a href="#contato" className="inline-block px-6 py-3 rounded-md border border-slate-900 text-slate-900 font-semibold">Fale com um especialista</a>
          </div>

          <div className="mt-6 text-sm text-gray-500">Empresa: <span className="font-medium">JM ENTERPRISE SOLUTIONS</span> — Soluções financeiras para micro e pequenas empresas.</div>
        </section>

        <aside className="bg-white rounded-2xl shadow-md p-6">
          <div className="text-sm text-gray-500">Simulação rápida</div>
          <h3 className="mt-2 font-semibold text-lg">Solicite uma proposta</h3>

          <form id="lead-form" className="mt-4 space-y-3">
            <div>
              <label className="text-xs text-gray-600">Nome do responsável</label>
              <input className="w-full mt-1 px-3 py-2 border rounded-md text-sm" placeholder="Nome completo" />
            </div>
            <div>
              <label className="text-xs text-gray-600">CNPJ</label>
              <input className="w-full mt-1 px-3 py-2 border rounded-md text-sm" placeholder="00.000.000/0000-00" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-600">Telefone (WhatsApp)</label>
                <input className="w-full mt-1 px-3 py-2 border rounded-md text-sm" placeholder="(00) 9 0000-0000" />
              </div>
              <div>
                <label className="text-xs text-gray-600">E‑mail</label>
                <input className="w-full mt-1 px-3 py-2 border rounded-md text-sm" placeholder="email@empresa.com" />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-600">Valor desejado (R$)</label>
              <input className="w-full mt-1 px-3 py-2 border rounded-md text-sm" placeholder="Ex.: 50.000" />
            </div>

            <div className="flex items-center gap-3 mt-3">
              <input type="checkbox" id="consent" className="w-4 h-4" />
              <label htmlFor="consent" className="text-sm text-gray-600">Autorizo contato e envio de proposta</label>
            </div>

            <div className="mt-3">
              <button type="button" className="w-full px-4 py-2 rounded-md bg-yellow-500 text-slate-900 font-semibold">Quero receber proposta</button>
            </div>

            <div className="text-xs text-gray-400 mt-2">* Sujeito às regras e critérios do programa PRONAMPE e análise de crédito.</div>
          </form>
        </aside>
      </main>

      <section id="beneficios" className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h4 className="font-semibold">Para quem é</h4>
            <p className="mt-2 text-sm text-gray-600">Micro e pequenas empresas com CNPJ ativo que buscam capital de giro com condições especiais previstas pelo PRONAMPE.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h4 className="font-semibold">Vantagens</h4>
            <ul className="mt-2 text-sm text-gray-600 space-y-2">
              <li>Taxas compatíveis ao programa</li>
              <li>Pagamento em prazos negociáveis</li>
              <li>Acompanhamento por gestor dedicado</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h4 className="font-semibold">Documentos</h4>
            <p className="mt-2 text-sm text-gray-600">Contrato social, última declaração de imposto, extratos e documentos pessoais dos sócios. A lista será informada no contato.</p>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-semibold">Como funciona o processo</h3>
        <ol className="mt-4 space-y-4 text-gray-600">
          <li><span className="font-semibold">1.</span> Envie a solicitação pela landing ou WhatsApp.</li>
          <li><span className="font-semibold">2.</span> Análise rápida dos documentos e elegibilidade PRONAMPE.</li>
          <li><span className="font-semibold">3.</span> Proposta personalizada e assinatura digital.</li>
          <li><span className="font-semibold">4.</span> Liberação do recurso e acompanhamento pós‑contratação.</li>
        </ol>
      </section>

      <section id="simule" className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-slate-900 to-yellow-500 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold">Quer uma simulação agora?</h3>
          <p className="mt-2 text-sm opacity-90">Preencha o formulário e um consultor entrará em contato para uma proposta sem compromisso.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input placeholder="Valor desejado (R$)" className="px-3 py-2 rounded-md text-sm text-slate-900" />
            <input placeholder="Prazo desejado (meses)" className="px-3 py-2 rounded-md text-sm text-slate-900" />
            <button className="px-4 py-2 rounded-md bg-white text-slate-900 font-semibold">Simular</button>
          </div>
        </div>
      </section>

      <section id="contato" className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h4 className="font-semibold text-lg">Pronto para conversar?</h4>
            <p className="text-sm text-gray-600 mt-2">Envie sua solicitação pelo WhatsApp ou ligue — atendimento especializado para empresas.</p>
            <div className="mt-4 space-y-2 text-sm">
              <div>📞 WhatsApp: <span className="font-medium">(48)984844847</span></div>
              <div>✉️ E‑mail: joaomarcelogarcez3@gmail.com
 <span className="font-medium">contato@jmenterprise.com.br</span></div>
            </div>
          </div>
          <div className="w-48 h-32 bg-slate-100 rounded-lg flex items-center justify-center text-sm text-gray-500">Logotipo / Imagem</div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white mt-10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">© {new Date().getFullYear()} JM ENTERPRISE SOLUTIONS — Todos os direitos reservados.</div>
          <div className="text-sm opacity-80">Política de privacidade • Termos • Atendimento</div>
        </div>
      </footer>
    </div>
  );
}
