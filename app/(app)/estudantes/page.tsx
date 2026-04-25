"use client";
import { useState } from "react";
import { estudantes, discProfiles } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ArrowLeft, Download, Filter, Search, Link2 } from "lucide-react";

const discColors: Record<string,string> = { D:"bg-red-100 text-red-700",I:"bg-amber-100 text-amber-700",S:"bg-emerald-100 text-emerald-700",C:"bg-blue-100 text-blue-700" };
const statusBadge: Record<string,string> = { em_estagio:"green",em_processo:"blue",disponivel:"yellow",aprovado:"purple" };
const statusLabel: Record<string,string> = { em_estagio:"Em Estágio",em_processo:"Em Processo",disponivel:"Disponível",aprovado:"Aprovado" };

export default function EstudantesPage() {
  const [busca, setBusca] = useState("");
  const [filtros, setFiltros] = useState({ disc:"",status:"",curso:"" });
  const [curriculo, setCurriculo] = useState<string|null>(null);
  const [showFiltros, setShowFiltros] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const { show } = useToast();
  const linkCadastro = "https://smarter.com.br/cadastro-estudante?ref=f1";

  const estudante = estudantes.find(e=>e.id===curriculo);
  const profile = estudante ? discProfiles[estudante.disc as keyof typeof discProfiles] : null;

  const lista = estudantes.filter(e=>{
    const q = busca.toLowerCase();
    const matchBusca = !busca || e.nome.toLowerCase().includes(q)||e.curso.toLowerCase().includes(q)||e.cidade.toLowerCase().includes(q)||e.instituicao.toLowerCase().includes(q);
    const matchDisc = !filtros.disc || e.disc===filtros.disc;
    const matchStatus = !filtros.status || e.status===filtros.status;
    const matchCurso = !filtros.curso || e.curso.toLowerCase().includes(filtros.curso.toLowerCase());
    return matchBusca && matchDisc && matchStatus && matchCurso;
  });

  if (curriculo && estudante && profile) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setCurriculo(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">Currículo — {estudante.nome}</h2>
          <Badge variant={statusBadge[estudante.status] as any}>{statusLabel[estudante.status]}</Badge>
          <Button variant="secondary" size="sm" className="ml-auto" onClick={()=>show("Currículo exportado como PDF! ✓")}><Download size={14}/>Exportar PDF</Button>
        </div>

        {/* Cabeçalho currículo */}
        <Card className="p-6 mb-5">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#f5c400] flex items-center justify-center text-2xl font-black text-[#0f2a5e] flex-shrink-0">
              {estudante.nome.split(" ").map(n=>n[0]).slice(0,2).join("")}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-black text-slate-800">{estudante.nome}</h2>
              <p className="text-slate-500 text-sm mt-0.5">{estudante.curso} • {estudante.instituicao} • {estudante.periodo} Período</p>
              <p className="text-slate-400 text-sm">{estudante.cidade}, {estudante.uf} • {estudante.email} • {estudante.tel}</p>
              <div className="flex gap-2 mt-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${discColors[estudante.disc]}`}>DISC: {estudante.disc} — {estudante.discDescricao}</span>
                <Badge variant={statusBadge[estudante.status] as any}>{statusLabel[estudante.status]}</Badge>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">Matching: {estudante.matching}%</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-5 mb-5">
          {/* Formação */}
          <Card className="p-5 col-span-2">
            <h3 className="text-sm font-bold text-slate-700 mb-3 pb-2 border-b border-slate-100">🎓 Formação Acadêmica</h3>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-slate-800">{estudante.instituicao}</p>
                <p className="text-sm text-slate-600">{estudante.curso}</p>
                <p className="text-xs text-slate-400">Cursando {estudante.periodo} Período</p>
              </div>
              <Badge variant="blue">Em curso</Badge>
            </div>
            <h3 className="text-sm font-bold text-slate-700 mt-5 mb-3 pb-2 border-b border-slate-100">💼 Experiências</h3>
            <div className="space-y-3">
              {[
                { cargo:"Assistente Administrativo", empresa:"Comercial ABC (estágio)", periodo:"Jan 2024 – atual", desc:"Apoio nas rotinas administrativas, controle de planilhas e atendimento ao cliente." },
                { cargo:"Auxiliar de Escritório", empresa:"Escritório Silva & Associados", periodo:"Jun 2023 – Dez 2023", desc:"Organização de documentos, atendimento telefônico e suporte à equipe jurídica." },
              ].map((exp,i)=>(
                <div key={i} className="border-l-2 border-[#0f2a5e] pl-3">
                  <p className="font-semibold text-sm text-slate-800">{exp.cargo}</p>
                  <p className="text-xs text-slate-500">{exp.empresa} • {exp.periodo}</p>
                  <p className="text-xs text-slate-600 mt-1">{exp.desc}</p>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-bold text-slate-700 mt-5 mb-3 pb-2 border-b border-slate-100">🛠 Habilidades</h3>
            <div className="flex flex-wrap gap-2">
              {["Excel Intermediário","Word","PowerPoint","Atendimento ao Cliente","Organização","Proatividade","Trabalho em Equipe","Comunicação","Pacote Office"].map(h=>(
                <span key={h} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">{h}</span>
              ))}
            </div>
            <h3 className="text-sm font-bold text-slate-700 mt-5 mb-3 pb-2 border-b border-slate-100">✏️ Informações Adicionais</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-600 min-h-12">
              Participei do projeto de extensão universitária de 2023. Tenho interesse em crescer na área de Gestão de Pessoas e RH.
            </div>
            <h3 className="text-sm font-bold text-slate-700 mt-5 mb-3 pb-2 border-b border-slate-100">🌐 Idiomas</h3>
            <div className="flex gap-3">
              {[["Português","Nativo"],["Inglês","Básico"]].map(([l,n])=>(
                <div key={l} className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-700">{l}</span>
                  <Badge variant="gray">{n}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* DISC sidebar */}
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-3">🧠 Perfil DISC</h3>
              <div className="text-center mb-3">
                <div className="text-4xl mb-1">{profile.emoji}</div>
                <p className="font-black text-lg" style={{color:profile.cor}}>{profile.nome}</p>
                <p className="text-xs text-slate-500 mt-1">{profile.descricao.slice(0,80)}…</p>
              </div>
              {/* Gráfico DISC */}
              <div className="space-y-2 mt-3">
                {Object.entries(discProfiles).map(([k,v])=>(
                  <div key={k} className="flex items-center gap-2">
                    <span className="text-xs font-bold w-4" style={{color:v.cor}}>{k}</span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full">
                      <div className="h-2 rounded-full transition-all" style={{width:k===estudante.disc?"85%":k==="C"?"45%":k==="I"?"30%":"20%",background:v.cor}}/>
                    </div>
                    <span className="text-xs text-slate-400">{k===estudante.disc?"85%":k==="C"?"45%":k==="I"?"30%":"20%"}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-2">💪 Pontos Fortes</h3>
              <ul className="space-y-1">{profile.pontosFort.map((p:string)=><li key={p} className="text-xs text-slate-600">✅ {p}</li>)}</ul>
              <h3 className="text-sm font-bold text-slate-700 mt-3 mb-2">📈 A Desenvolver</h3>
              <ul className="space-y-1">{profile.pontosDesenv.map((p:string)=><li key={p} className="text-xs text-slate-600">⚡ {p}</li>)}</ul>
              <h3 className="text-sm font-bold text-slate-700 mt-3 mb-2">🎯 Áreas Compatíveis</h3>
              <div className="flex flex-wrap gap-1">{profile.areas.map((a:string)=><Badge key={a} variant="blue">{a}</Badge>)}</div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{estudantes.length} estudantes • {lista.length} exibidos</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={()=>setShowFiltros(p=>!p)}><Filter size={14}/>Filtros</Button>
          <Button variant="secondary" onClick={()=>setLinkModal(true)}><Link2 size={14}/>Link de Cadastro</Button>
          <Button onClick={()=>show("Formulário de novo estudante!")}>+ Novo Estudante</Button>
        </div>
      </div>

      {showFiltros&&(
        <Card className="p-4 mb-4">
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Perfil DISC</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" value={filtros.disc} onChange={e=>setFiltros(p=>({...p,disc:e.target.value}))}>
                <option value="">Todos</option>
                {["D","I","S","C"].map(d=><option key={d} value={d}>DISC: {d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Status</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" value={filtros.status} onChange={e=>setFiltros(p=>({...p,status:e.target.value}))}>
                <option value="">Todos</option>
                <option value="disponivel">Disponível</option>
                <option value="em_estagio">Em Estágio</option>
                <option value="em_processo">Em Processo</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Curso</label>
              <input className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="Administração…" value={filtros.curso} onChange={e=>setFiltros(p=>({...p,curso:e.target.value}))}/>
            </div>
            <div className="flex items-end">
              <Button variant="secondary" className="w-full justify-center" onClick={()=>setFiltros({disc:"",status:"",curso:""})}>Limpar Filtros</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Link de Cadastro Modal */}
      <Modal open={linkModal} onClose={()=>setLinkModal(false)} title="Link de Cadastro de Estudantes">
        <p className="text-sm text-slate-500 mb-3">Envie este link para grupos de estudantes. Ao se cadastrar, receberão e-mail com login e senha para acessar o portal do aluno, onde farão o teste DISC e preencherão o currículo.</p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono text-slate-700 break-all mb-4">{linkCadastro}</div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 text-center">
            <p className="text-xl mb-1">📝</p>
            <p className="font-bold">Cadastro</p>
            <p>Estudante preenche dados básicos</p>
          </div>
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 text-center">
            <p className="text-xl mb-1">✉️</p>
            <p className="font-bold">Acesso</p>
            <p>Recebe e-mail com login e senha</p>
          </div>
          <div className="p-3 bg-violet-50 border border-violet-200 rounded-xl text-xs text-violet-700 text-center">
            <p className="text-xl mb-1">🧠</p>
            <p className="font-bold">Teste DISC</p>
            <p>Faz o teste no portal do aluno</p>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700 text-center">
            <p className="text-xl mb-1">📋</p>
            <p className="font-bold">Sistema</p>
            <p>Aparece em Estudantes/Currículos</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 justify-center" onClick={()=>show("Link copiado! ✓")}><Link2 size={14}/>Copiar Link</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>show("Compartilhado no WhatsApp!")}>📱 WhatsApp</Button>
        </div>
      </Modal>

      <div className="mb-4 relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 bg-white" placeholder="Buscar por nome, curso, cidade, instituição…" value={busca} onChange={e=>setBusca(e.target.value)}/>
      </div>

      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Nome","Curso","Instituição","Cidade","DISC","Matching","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {lista.map(e=>(
              <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setCurriculo(e.id)}>
                <td className="px-5 py-3"><p className="text-sm font-semibold">{e.nome}</p><p className="text-xs text-slate-400">{e.email}</p></td>
                <td className="px-5 py-3 text-sm">{e.curso}</td>
                <td className="px-5 py-3 text-sm">{e.instituicao}</td>
                <td className="px-5 py-3 text-sm">{e.cidade}, {e.uf}</td>
                <td className="px-5 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${discColors[e.disc]}`}>{e.disc}</span></td>
                <td className="px-5 py-3"><span className={`font-bold text-sm ${e.matching>=90?"text-emerald-600":e.matching>=70?"text-blue-600":"text-amber-600"}`}>{e.matching}%</span></td>
                <td className="px-5 py-3"><Badge variant={statusBadge[e.status] as any}>{statusLabel[e.status]}</Badge></td>
                <td className="px-5 py-3"><Button variant="secondary" size="sm" onClick={ev=>{ev.stopPropagation();setCurriculo(e.id);}}>Currículo →</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
