// Importing useState as a value (hook), and FC, ReactNode as types only (for TypeScript best practices)
import { useState } from "react";
import type { FC, ReactNode } from "react";

// Importing animation components from framer-motion
import { motion, AnimatePresence } from "framer-motion";

// Importing icons from lucide-react
import {
  ChevronDown, Sparkles, PlayCircle, Target, CheckCircle2, Lightbulb,
  Network, Cpu, Video, Layers, BarChart3, ArrowRight, TrendingUp,
  GripVertical, Edit3, Repeat, BrainCircuit
} from "lucide-react";

// --- TIPAGEM (TYPESCRIPT) ---
interface PlanItem {
  title: string;
  why: string;
  purpose: string;
}

interface PlanMonth {
  id: number;
  title: string;
  headline: string;
  focoPrincipal?: string;
  kpis?: string[];
  items: PlanItem[];
  marcosMenores?: string[];
}

interface BigMarcoOption {
  icon: ReactNode;
  title: string;
  desc: string;
}

// --- DADOS INICIAIS ---
const PLAN_INICIAL: PlanMonth[] = [
  { id: 1, title: "Mês 1 — Fundação e Foco", headline: "Estruturar a base operacional para tração", focoPrincipal: "Estabelecer e aprimorar processos", items: [ { title: "ICP & mensagens v1 para 3 verticais", why: "Definir quem mais sente as dores de Shadow IT e desperdício de SaaS aumenta conversão e evita dispersão.", purpose: "Foco e eficiência nas listas, copy alinhada ao vocabulário de cada vertical." }, { title: "Pitch & discovery guide com dores/gains", why: "Discovery consistente mapeia custos de licenças ociosas, riscos e auditorias.", purpose: "Criar aderência e urgência logo nos primeiros contatos." }, { title: "CRM configurado com cadências de 8–12 toques", why: "Processo previsível > sorte. Cadência omnichannel padroniza abordagem.", purpose: "Medir, aprender e escalar com governança desde o dia 1." } ] },
  { id: 2, title: "Mês 2 — Tração e Prova", headline: "Validar o processo e gerar os primeiros resultados", kpis: ["400–600 toques/semana", "6% resposta", "8–12 SQLs/mês", "Show rate ≥ 60%"], items: [ { title: "Playbook v1 consolidado", why: "Padroniza negociação e qualificação; reduz variação entre reps.", purpose: "Previsibilidade e ramp mais rápido de novos SDRs/AEs." }, { title: "Lista de 400 contas ICP e 1.200 contatos", why: "Lista grande e qualificada mantém a máquina abastecida.", purpose: "Garantir volume e foco (CIO, Head de TI, Procurement, FinOps)." }, { title: "Hiring de 1 SDR pleno", why: "Capacidade = resultados. Um SDR dedicado amplia testes e volume.", purpose: "Alcançar metas de contato/SQL mantendo qualidade." }, { title: "Governança de funil (reuniões e coaching)", why: "Rotina de melhoria contínua acelera o que já está funcionando.", purpose: "Aumentar taxa de show e conversão SQL→oppty." } ], marcosMenores: ["Cases rápidos documentados", "1ª cadência refinada com A/B test"] },
  { id: 3, title: "Mês 3 — Escala e Previsibilidade", headline: "Otimizar e preparar para o crescimento", kpis: ["10–15 SQLs/mês", "Conversão SQL→oppty ≥ 35%", "CPL decrescente"], items: [ { title: "Bot de scraping/enrichment para 200 contas/mês", why: "Automação mantém listas vivas e personalização com dados reais.", purpose: "Abastecer o topo do funil com contas/contatos certos todo mês." }, { title: "Preço e pacotes refinados (Core/Pro/Enterprise)", why: "Clareza de valor e ancoragem simplificam a compra.", purpose: "Elevar win-rate e reduzir travas de procurement." }, { title: "Integração marketing + vendas (roadmap Q2)", why: "Alinhamento de narrativas e geração de demanda recorrente.", purpose: "Preencher pipeline com leads educados e com fit." }, { title: "1 mini-case ou vídeo case publicado", why: "Prova social tangível encurta o ciclo.", purpose: "Transformar aprendizado em ativo de aquisição." } ] }
];

const BIG_MARCO_OPTIONS_INICIAL: BigMarcoOption[] = [
  { icon: <Network className="w-5 h-5 text-indigo-500" />, title: "Multi-threading em contas", desc: "Estratégia de abordar 3–5 decisores diferentes dentro da mesma empresa (TI, Financeiro, Compras, RH), aumentando chances de engajamento." },
  { icon: <Cpu className="w-5 h-5 text-indigo-500" />, title: "Bot de conteúdo (AI + Ollama + scraping)", desc: "Usar scraping das contas-alvo + LLMs para gerar emails personalizados em escala, alimentados com dados da própria empresa." },
  { icon: <Video className="w-5 h-5 text-indigo-500" />, title: "Vídeo cases curtos", desc: "Produzir depoimentos de 60–90s de clientes pilotos, fáceis de compartilhar no LinkedIn e em cadências de prospecção." },
  { icon: <BarChart3 className="w-5 h-5 text-indigo-500" />, title: "Estudo setorial (report)", desc: "Lançar um benchmark sobre Shadow IT / gestão de SaaS no Brasil, virando referência e gerando inbound + mídia espontânea." },
  { icon: <Layers className="w-5 h-5 text-indigo-500" />, title: "ABM piloto em 10 contas estratégicas", desc: "Montar campanhas 100% personalizadas (conteúdo, ads segmentados, emails) para contas de alto valor." },
  { icon: <Sparkles className="w-5 h-5 text-indigo-500" />, title: "Programa Beta Cliente", desc: "Selecionar 3–4 empresas estratégicas com desconto ou benefício para se tornarem um case oficial em 90 dias." }
];

// --- COMPONENTES AUXILIARES ---

const Logo = () => (
  <svg width="90" height="30" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="60" y="24" fontFamily="Arial, sans-serif" fontSize="26" fontWeight="700" fill="#111827" dominantBaseline="middle" textAnchor="middle">Niuco</text>
  </svg>
);

const Badge: FC<{ children: ReactNode; variant?: "default" | "outline" }> = ({ children, variant = "default" }) => {
  const variants = {
    default: "px-3 py-1 text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200/80 rounded-full",
    outline: "px-3 py-1 text-xs font-medium bg-white text-gray-600 border border-gray-200 rounded-full"
  };
  return <span className={variants[variant]}>{children}</span>;
};

// --- COMPONENTES PRINCIPAIS ---

interface SectionCardProps extends PlanItem {
  onReplace: () => void;
  isDragging?: boolean;
  isReorderMode?: boolean;
  index: number;
  onDragStart?: (index: number) => void;
  onDragEnd?: () => void;
  onDragOver?: (index: number) => void;
}

const SectionCard: FC<SectionCardProps> = ({ title, why, purpose, onReplace, isDragging = false, isReorderMode = false, index, onDragStart, onDragEnd, onDragOver }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      draggable={isReorderMode}
      onDragStart={() => isReorderMode && onDragStart && onDragStart(index)}
      onDragEnd={() => isReorderMode && onDragEnd && onDragEnd()}
      onDragOver={(e) => { if (isReorderMode && onDragOver) { e.preventDefault(); onDragOver(index); }}}
      className={`group rounded-xl border bg-white shadow-sm transition-all duration-300 overflow-hidden ${
        isDragging ? 'border-indigo-500 shadow-lg scale-[1.02] rotate-1' : 'border-gray-200/80 hover:shadow-md hover:border-gray-300'
      } ${isReorderMode ? 'cursor-move' : ''}`}
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-start justify-between p-5 text-left transition-colors duration-200">
        <div className="flex items-start gap-4 flex-1">
          {isReorderMode ? (
            <div className="cursor-grab active:cursor-grabbing pt-1 text-gray-400 hover:text-gray-600" onClick={(e) => e.stopPropagation()}> <GripVertical className="w-5 h-5" /> </div>
          ) : (
            <div className="w-6 h-6 mt-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{index + 1}</div>
          )}
          <p className="font-medium text-gray-800 flex-1 pr-4">{title}</p>
        </div>
        <div className="flex items-center gap-2">
           {!isReorderMode && (
            <button
              onClick={(e) => { e.stopPropagation(); onReplace(); }}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 font-semibold flex items-center gap-1.5"
              title="Substituir por alternativa"
            > <Repeat className="w-3 h-3"/> Trocar </button>
          )}
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
            <div className="px-5 pb-5 text-sm space-y-4 border-t border-gray-100 pt-4">
              <div className="flex items-start gap-3 text-gray-700"> <BrainCircuit className="w-4 h-4 mt-0.5 text-indigo-500 flex-shrink-0"/> <div><span className="font-semibold text-gray-800">Por quê?</span> {why}</div> </div>
              <div className="flex items-start gap-3 text-gray-700"> <Target className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0"/> <div><span className="font-semibold text-gray-800">Propósito:</span> {purpose}</div> </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface MonthPanelProps {
  data: PlanMonth;
  alternatives: BigMarcoOption[];
  onUpdateItems: (monthId: number, newItems: PlanItem[]) => void;
  onReplaceItem: (monthId: number, itemIndex: number, newAlternative: BigMarcoOption) => void;
  onAddItem: (monthId: number, newAlternative: BigMarcoOption) => void;
}

const MonthPanel: FC<MonthPanelProps> = ({ data, alternatives, onUpdateItems, onReplaceItem, onAddItem }) => {
  const [selectedAction, setSelectedAction] = useState<{ monthId: number; itemIndex?: number } | null>(null);
  const [isReorderMode, setIsReorderMode] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => setDraggedIndex(index);
  const handleDragEnd = () => setDraggedIndex(null);
  const handleDragOver = (index: number) => { if (draggedIndex !== null && draggedIndex !== index) { const newItems = [...data.items]; const d = newItems.splice(draggedIndex, 1)[0]; newItems.splice(index, 0, d); onUpdateItems(data.id, newItems); setDraggedIndex(index); }};

  const handleSelectAlternative = (option: BigMarcoOption) => {
    if (!selectedAction) return;
    if (selectedAction.itemIndex !== undefined) {
      onReplaceItem(selectedAction.monthId, selectedAction.itemIndex, option);
    } else {
      onAddItem(selectedAction.monthId, option);
    }
    setSelectedAction(null);
  };

  return (
    <>
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center border-4 border-white shadow-sm"> <span className="text-indigo-600 font-bold text-xl">{data.id}</span> </div>
              <div> <h3 className="text-2xl font-bold text-gray-900">{data.title}</h3> <p className="text-gray-500">{data.headline}</p> </div>
            </div>
            <div className="flex items-center gap-2 sm:ml-auto">
              <button onClick={() => setIsReorderMode(!isReorderMode)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${ isReorderMode ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200' }`} > <Edit3 className="w-4 h-4" /> {isReorderMode ? 'Concluir' : 'Reordenar'} </button>
              <button onClick={() => setSelectedAction({ monthId: data.id })} className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-semibold flex items-center gap-2"> <Sparkles className="w-4 h-4" /> Adicionar Marco </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {data.focoPrincipal ? <Badge>Foco: {data.focoPrincipal}</Badge> : data.kpis?.map((k, i) => <Badge key={i}>{k}</Badge>)}
            {data.marcosMenores?.map((m, idx) => <Badge key={idx} variant="outline">{m}</Badge>)}
          </div>
          {isReorderMode && ( <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} className="rounded-lg bg-indigo-50 border border-indigo-200 p-4 mt-4"> <div className="flex items-center gap-2 text-indigo-700"> <Edit3 className="w-5 h-5" /> <span className="text-sm font-semibold">Modo de Reordenação Ativo</span> </div> <p className="text-xs text-indigo-600 mt-1 ml-7">Arraste os cards para reorganizar a prioridade dos marcos.</p> </motion.div> )}
        </div>
        <div className="grid gap-4">
          {data.items.map((item, i) => <SectionCard key={`${data.id}-${item.title}`} {...item} index={i} isReorderMode={isReorderMode} isDragging={draggedIndex === i} onReplace={() => setSelectedAction({ monthId: data.id, itemIndex: i })} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragOver={handleDragOver}/>)}
        </div>
      </div>

      <AnimatePresence>
        {selectedAction && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setSelectedAction(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ duration: 0.2, ease: "circOut" }} className="w-full max-w-4xl rounded-2xl bg-gray-50 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()} >
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900">Selecione um Marco Alternativo</h3>
                <p className="text-gray-500 mt-1 text-sm">{selectedAction.itemIndex !== undefined ? "O marco atual voltará para esta lista de opções." : "Escolha um novo marco para adicionar ao plano."}</p>
              </div>
              <div className="p-6 grid md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
                {alternatives.map((opt, i) => (
                  <motion.button key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }} onClick={() => handleSelectAlternative(opt)} className="text-left rounded-xl border border-gray-200/80 p-5 bg-white hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-200 group flex items-start gap-4">
                    <div className="mt-1">{opt.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1 group-hover:text-indigo-700 transition-colors">{opt.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{opt.desc}</p>
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-indigo-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity"> Selecionar <ArrowRight className="w-3.5 h-3.5"/> </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- COMPONENTE PAI (APP) ---

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [planData, setPlanData] = useState<PlanMonth[]>(PLAN_INICIAL);
  const [alternativeMarcos, setAlternativeMarcos] = useState<BigMarcoOption[]>(BIG_MARCO_OPTIONS_INICIAL);

  // Lógica de troca de itens com retorno para a lista de alternativas
  const handleReplaceItem = (monthId: number, itemIndex: number, selectedAlternative: BigMarcoOption) => {
    let oldPlanItem: PlanItem | null = null;
    
    // Atualiza o plano principal
    const newPlanData = planData.map(month => {
      if (month.id === monthId) {
        oldPlanItem = month.items[itemIndex]; // Guarda o item antigo
        const updatedItems = [...month.items];
        updatedItems[itemIndex] = { title: selectedAlternative.title, why: selectedAlternative.desc, purpose: "Marco personalizado para acelerar resultados." };
        return { ...month, items: updatedItems };
      }
      return month;
    });
    setPlanData(newPlanData);

    // Atualiza a lista de alternativas
    if (oldPlanItem) {
      // Cria um novo objeto BigMarcoOption para adicionar de volta à lista de alternativas.
      // Usamos as propriedades 'title' e 'why' do oldPlanItem, que é do tipo PlanItem.
      // Isso é seguro porque oldPlanItem é garantidamente um PlanItem (não 'never').
      const oldAlternative: BigMarcoOption = {
        icon: <Lightbulb className="w-5 h-5 text-indigo-500" />, // Ícone padrão para itens que voltam
        title: (oldPlanItem as PlanItem).title, // Fazemos o cast para garantir o tipo
        desc: (oldPlanItem as PlanItem).why,    // Fazemos o cast para garantir o tipo
      };

      // Prepara a nova lista de alternativas, removendo o item selecionado e adicionando o antigo de volta
      const newAlternatives = alternativeMarcos
        .filter(alt => alt.title !== selectedAlternative.title) // Remove o item selecionado
        .concat(oldAlternative); // Adiciona o item antigo de volta

      setAlternativeMarcos(newAlternatives);
    }
  };
  
  // Adiciona um novo item (sem retorno)
  const handleAddItem = (monthId: number, selectedAlternative: BigMarcoOption) => {
    const newPlanItem: PlanItem = { title: selectedAlternative.title, why: selectedAlternative.desc, purpose: "Marco adicional para customizar o plano." };
    setPlanData(prev => prev.map(month => month.id === monthId ? { ...month, items: [...month.items, newPlanItem] } : month));
    setAlternativeMarcos(prev => prev.filter(alt => alt.title !== selectedAlternative.title));
  };
  
  const handleUpdateItems = (monthId: number, newItems: PlanItem[]) => {
    setPlanData(prev => prev.map(month => month.id === monthId ? { ...month, items: newItems } : month));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4"> <Logo/> </div>
          <nav className="hidden md:flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
            {[1, 2, 3].map((m) => ( <button key={m} onClick={() => setActiveTab(m)} className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all duration-300 ${ activeTab === m ? "bg-white text-indigo-600 shadow-sm" : "text-gray-600 hover:text-gray-900" }`}> Mês {m} </button> ))}
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-900"> Plano de 90 Dias para Go-to-Market </h1>
            <p className="text-lg text-gray-600"> Explore o plano de ação mês a mês. Interaja com os cards para ver detalhes, reordenar prioridades ou substituir marcos por alternativas estratégicas. </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div className="inline-flex items-center gap-2 font-medium text-gray-700"> <CheckCircle2 className="w-5 h-5 text-green-500"/> Estruturar </div>
              <div className="inline-flex items-center gap-2 font-medium text-gray-700"> <TrendingUp className="w-5 h-5 text-indigo-500"/> Tracionar </div>
              <div className="inline-flex items-center gap-2 font-medium text-gray-700"> <PlayCircle className="w-5 h-5 text-purple-500"/> Escalar </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl border border-gray-200/80 bg-white/70 backdrop-blur-sm p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4"> <Target className="w-6 h-6 text-indigo-600"/> <h3 className="font-semibold text-gray-900">Linha do Tempo Interativa</h3> </div>
              <div className="grid gap-3">
                {planData.map((month) => (
                  <button key={month.id} onClick={() => setActiveTab(month.id)} className={`group rounded-xl p-4 border text-left transition-all duration-200 hover:scale-[1.02] ${ activeTab === month.id ? "border-indigo-500 bg-indigo-50 shadow-md" : "border-gray-200/80 bg-white hover:border-gray-300 hover:shadow-sm" }`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${ activeTab === month.id ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600" }`}>{month.id}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{month.title.split('—')[1].trim()}</div>
                        <div className="text-sm text-gray-500 truncate">{month.headline}</div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform"/>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-2xl border border-gray-200/80 bg-white/70 backdrop-blur-sm p-6 md:p-10 shadow-lg">
          <MonthPanel data={planData[activeTab - 1]} alternatives={alternativeMarcos} onUpdateItems={handleUpdateItems} onReplaceItem={handleReplaceItem} onAddItem={handleAddItem}/>
        </motion.div>
      </main>

      <footer className="border-t border-gray-200/80 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <Logo />
          <span className="text-sm text-gray-500"> © {new Date().getFullYear()} Proposta GTM Interativa </span>
        </div>
      </footer>
    </div>
  );
}