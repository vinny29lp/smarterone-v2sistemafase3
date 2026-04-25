// ============================================================
// SMARTER ONE V2 — Templates de Documentos de Estágio
// Lei 11.788/2008 — Rodada 4
// ============================================================

export interface ContratoData {
  numero: string;
  dataAssinatura: string;
  cidadeAssinatura: string;
  tipoEstagio: string;
  estudante: Record<string,string>;
  empresa: Record<string,string>;
  instituicao: Record<string,string>;
  smarter: Record<string,string>;
  estagio: Record<string,any>;
}

export function valorExtenso(v: number): string {
  if (v === 0) return "zero reais";
  if (v < 0) return "menos " + valorExtenso(-v);
  const n = ["zero","um","dois","tres","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","quatorze","quinze","dezesseis","dezessete","dezoito","dezenove"];
  const d = ["","","vinte","trinta","quarenta","cinquenta","sessenta","setenta","oitenta","noventa"];
  const c = ["","cem","duzentos","trezentos","quatrocentos","quinhentos","seiscentos","setecentos","oitocentos","novecentos"];
  if (v < 20) return n[v] + " reais";
  if (v < 100) return d[Math.floor(v/10)] + (v%10 ? " e " + n[v%10] : "") + " reais";
  if (v < 1000) return c[Math.floor(v/100)] + (v%100 ? " e " + valorExtenso(v%100).replace(" reais","") : "") + " reais";
  const mil = Math.floor(v/1000);
  const resto = v % 1000;
  return (mil === 1 ? "um mil" : valorExtenso(mil).replace(" reais","") + " mil") + (resto ? " e " + valorExtenso(resto) : " reais");
}

export function dataExtenso(d: string): string {
  const meses = ["janeiro","fevereiro","marco","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  const p = d.split("/");
  if (p.length < 3) return d;
  return parseInt(p[0]) + " de " + meses[parseInt(p[1])-1] + " de " + p[2];
}

export function validarTCE(c: ContratoData): string[] {
  const alertas: string[] = [];
  const ch = parseInt(String(c.estagio.chSemanal)) || 0;
  if (ch > 30) alertas.push("A carga horaria semanal (" + ch + "h) ultrapassa o limite de 30h da Lei 11.788/08.");
  if (!c.empresa.supervisor) alertas.push("Informe o Supervisor da Empresa antes de gerar o TCE.");
  if (!c.instituicao.orientador) alertas.push("Informe o Orientador da Instituicao de Ensino.");
  if (!c.estagio.apoliceSeguro) alertas.push("Informe a Apolice de Seguro de Vida Obrigatoria.");
  if (c.estagio.dataInicio && c.estagio.dataFim) {
    try {
      const ini = new Date(c.estagio.dataInicio.split("/").reverse().join("-"));
      const fim = new Date(c.estagio.dataFim.split("/").reverse().join("-"));
      const dias = (fim.getTime() - ini.getTime()) / (1000*60*60*24);
      if (dias > 730) alertas.push("O estagio ultrapassa 2 anos. Verifique excecao legal (PcD).");
    } catch(_) {}
  }
  return alertas;
}

function docHeader(titulo: string): string {
  return '<div class="doc-header"><div class="doc-logo">Smarter Estagios</div><div class="doc-title">' + titulo + '</div></div>';
}

function assinaturas(partes: string[]): string {
  const cols = partes.map(p => '<div class="doc-assinatura"><div class="doc-linha-assinatura"></div><p class="doc-sub">' + p + '</p></div>');
  return '<div class="doc-assinaturas">' + cols.join("") + '</div>';
}

function tabelaHorarios(horarios: any[]): string {
  const rows = horarios.map((h: any) => '<tr><td>' + h.dia + '</td><td>' + h.h1 + '</td><td>' + h.h2 + '</td></tr>');
  return '<table class="doc-table-horario"><thead><tr><th>Dia</th><th>Horario Inicial</th><th>Horario Final</th></tr></thead><tbody>' + rows.join("") + '</tbody></table>';
}

function dadosSection(titulo: string, campos: [string,string][]): string {
  const rows = campos.map(([l,v]) => '<tr><td class="label">' + l + ':</td><td>' + (v||"—") + '</td></tr>');
  return '<div class="doc-section"><h3>' + titulo + '</h3><table class="doc-table-dados">' + rows.join("") + '</table></div>';
}

export function gerarTCE(c: ContratoData): string {
  const e = c.estudante, emp = c.empresa, ies = c.instituicao, sm = c.smarter, est = c.estagio;
  const horarios = (est.horarios as any[]) || [];
  const intervalo = est.intervalo ? est.intervalo + " minutos" : "Sem intervalo";
  const bolsaFmt = "R$ " + Number(est.valorBolsa).toLocaleString("pt-BR",{minimumFractionDigits:2}) + " (" + valorExtenso(Number(est.valorBolsa)) + ") mensais";
  
  return '<div class="doc-smarter">' +
    docHeader("TERMO DE COMPROMISSO DE ESTAGIO E ACORDO DE COOPERACAO") +
    '<p class="doc-subtitle">Conforme Lei no 11.788, de 25 de setembro de 2008</p>' +
    '<p class="doc-intro">Aos ' + dataExtenso(c.dataAssinatura) + ', na cidade de ' + c.cidadeAssinatura + ', a INSTITUICAO DE ENSINO abaixo relacionada e a UNIDADE CONCEDENTE abaixo relacionada, atraves de seus representantes, celebram entre si o AGENTE DE INTEGRACAO, juntamente com o(a) ESTAGIARIO(A), que tem por objetivo formalizar as condicoes basicas para a realizacao de Estagio ' + c.tipoEstagio + ' do(a) estudante da Instituicao de Ensino junto a Unidade Concedente.</p>' +
    dadosSection("INSTITUICAO DE ENSINO", [["Nome Fantasia",ies.nomeFan],["Razao Social",ies.razaoSocial],["CNPJ",ies.cnpj],["Endereco",ies.endereco + ", " + ies.bairro + " — " + ies.cidade + "/" + ies.estado],["Telefone",ies.telefone],["Orientador(a)",ies.orientador + " — " + ies.cargoOrientador],["E-mail",ies.email]]) +
    dadosSection("UNIDADE CONCEDENTE", [["Nome Fantasia",emp.nomeFan],["Razao Social",emp.razaoSocial],["CNPJ",emp.cnpj],["Endereco",emp.endereco + ", " + emp.bairro + " — " + emp.cidade + "/" + emp.estado],["Telefone",emp.telefone],["Supervisor(a)",emp.supervisor + " — " + emp.cargoSupervisor],["E-mail",emp.emailSupervisor]]) +
    dadosSection("ESTAGIARIO(A)", [["Nome",e.nome],["CPF",e.cpf + " — RG: " + e.rg],["Data de Nascimento",e.dataNascimento],["Endereco",e.endereco + ", " + e.bairro + " — " + e.cidade + "/" + e.estado],["Celular",e.celular],["E-mail",e.email],["Curso",e.curso + " — " + e.periodo + "o Periodo"]]) +
    '<p>Celebram entre si, atraves de <strong>' + sm.razaoSocial + '</strong>, CNPJ: ' + sm.cnpj + ', o TERMO DE COMPROMISSO DE ESTAGIO, de acordo com a Lei no 11.788/2008, sob as seguintes condicoes:</p>' +
    '<div class="doc-clausulas">' +
    '<p><strong>CLAUSULA 1a</strong> — O Termo de Compromisso de Estagio nao caracteriza vinculacao empregaticia entre o(a) ESTAGIARIO(A) e a UNIDADE CONCEDENTE.</p>' +
    '<p><strong>CLAUSULA 2a</strong> — Este Termo tera vigencia de <strong>' + est.dataInicio + '</strong> ate <strong>' + est.dataFim + '</strong>, podendo ser rescindido a qualquer momento ou prorrogado atraves de Termo Aditivo.</p>' +
    '<p><strong>CLAUSULA 3a</strong> — As atividades de estagio se farao conforme abaixo:</p>' +
    tabelaHorarios(horarios) +
    '<p>Com ' + intervalo + ' de intervalo, perfazendo <strong>' + est.chSemanal + ' horas semanais</strong>.</p>' +
    '<p><strong>CLAUSULA 4a</strong> — Durante o periodo de avaliacao, a jornada diaria podera ser reduzida a metade.</p>' +
    '<p><strong>CLAUSULA 5a</strong> — O(A) ESTAGIARIO(A) tem direito ao recesso remunerado de 30 dias apos doze meses de estagio, ou proporcional se menos de um ano (art. 13, Lei 11.788/2008).</p>' +
    '<p><strong>CLAUSULA 6a</strong> — As atividades desenvolvidas deverao ser compativeis com o contexto basico do curso do(a) ESTAGIARIO(A).</p>' +
    '<p><strong>CLAUSULA 7a</strong> — Atividades inicialmente desenvolvidas: <span class="doc-atividades">' + est.atividades + '</span></p>' +
    '<p><strong>CLAUSULA 8a</strong> — A UNIDADE CONCEDENTE remunerara em <strong>' + bolsaFmt + '</strong> o(a) ESTAGIARIO(A), a titulo de bolsa-auxilio. Beneficio(s): <strong>' + est.beneficios + '</strong>.</p>' +
    '<p><strong>CLAUSULA 9a</strong> — O(A) ESTAGIARIO(A) devera cumprir o programa de estagio e as normas internas da UNIDADE CONCEDENTE.</p>' +
    '<p><strong>CLAUSULA 10a</strong> — Sempre que necessario, o(a) ESTAGIARIO(A) devera fornecer informacoes para acompanhamento e supervisao do estagio.</p>' +
    '<p><strong>CLAUSULA 11a</strong> — Na eventual conclusao, abandono ou trancamento do curso, o Termo sera interrompido automaticamente.</p>' +
    '<p><strong>CLAUSULA 12a</strong> — Fica <strong>' + sm.razaoSocial + '</strong> como centralizador do processo de estagio. Quaisquer alteracoes devem ser comunicadas ao AGENTE DE INTEGRACAO.</p>' +
    '<p><strong>CLAUSULA 13a</strong> — O(A) ESTAGIARIO(A) estara incluido(a) no Seguro Contra Acidentes Pessoais, Apolice no <strong>' + est.apoliceSeguro + '</strong> da <strong>' + est.seguradora + '</strong>, sob responsabilidade do AGENTE DE INTEGRACAO.</p>' +
    '<p><strong>CLAUSULA 14a — UNIDADE CONCEDENTE:</strong> garantir cumprimento das exigencias escolares; proporcionar atividade de aprendizagem compativel com a formacao; proporcionar condicoes de treinamento pratico; fornecer subsidios a IES para supervisao e avaliacao.</p>' +
    '<p><strong>CLAUSULA 15a — ESTAGIARIO(A):</strong> cumprir com empenho a programacao estabelecida; observar diretrizes e normas internas; comunicar a IES qualquer fato relevante; elaborar e entregar relatorio de estagio.</p>' +
    '<p><strong>CLAUSULA 16a — INSTITUICAO DE ENSINO:</strong> avaliar instalacoes e adequacao; notificar a UNIDADE CONCEDENTE sobre transferencia ou trancamento; indicar orientador para acompanhar e avaliar as atividades.</p>' +
    '<p><strong>CLAUSULA 17a — AGENTE DE INTEGRACAO:</strong> ajustar condicoes de realizacao; fazer acompanhamento administrativo; encaminhar negociacao do seguro; disponibilizar relatorio de acompanhamento periodicamente.</p>' +
    '</div>' +
    '<p>E por assim estarem de acordo, assinam este Termo em 4 (quatro) vias de igual teor e forma.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + dataExtenso(c.dataAssinatura) + '</p>' +
    assinaturas([ies.nomeFan + " — INSTITUICAO DE ENSINO", emp.nomeFan + " — UNIDADE CONCEDENTE", e.nome + " — ESTAGIARIO(A)", "Smarter Estagios — AGENTE DE INTEGRACAO"]) +
  '</div>';
}

export function gerarPlanoEstagio(c: ContratoData): string {
  const e = c.estudante, emp = c.empresa, ies = c.instituicao, est = c.estagio;
  const horarios = (est.horarios as any[]) || [];
  const dias = ["Domingo","Segunda-feira","Terca-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sabado"];
  const horariosRows = dias.map(dia => {
    const h = horarios.find((x:any) => x.dia === dia || x.dia.includes(dia.split("-")[0]));
    return '<tr><td>' + dia + '</td><td>' + (h ? h.h1 : "—") + '</td><td>' + (h ? h.h2 : "—") + '</td></tr>';
  }).join("");

  return '<div class="doc-smarter">' +
    docHeader("PLANO DE ESTAGIO") +
    '<table class="doc-table-dados doc-table-full">' +
    '<tr><td><strong>Aluno(a):</strong> ' + e.nome + '</td><td><strong>E-mail:</strong> ' + e.email + '</td></tr>' +
    '<tr><td colspan="2"><strong>Curso:</strong> ' + e.curso + ' — ' + e.periodo + 'o Periodo</td></tr>' +
    '<tr><td colspan="2"><strong>Instituicao de Ensino:</strong> ' + ies.razaoSocial + '</td></tr>' +
    '<tr><td colspan="2"><strong>CNPJ:</strong> ' + ies.cnpj + '</td></tr>' +
    '<tr><td colspan="2"><strong>Empresa Concedente:</strong> ' + emp.razaoSocial + '</td></tr>' +
    '<tr><td><strong>CNPJ:</strong> ' + emp.cnpj + '</td><td><strong>Ramo de Atividade:</strong> —</td></tr>' +
    '<tr><td><strong>Contato de RH:</strong> ' + emp.representante + '</td><td><strong>Tel:</strong> ' + emp.telefone + '</td></tr>' +
    '<tr><td colspan="2"><strong>E-mail:</strong> ' + emp.email + '</td></tr>' +
    '<tr><td><strong>Periodo:</strong> De ' + est.dataInicio + '</td><td>a ' + est.dataFim + '</td></tr>' +
    '</table>' +
    '<div class="doc-section"><h3>DESCRICAO DAS ATIVIDADES</h3>' +
    '<p class="doc-label">Descreva abaixo as principais atividades que o(a) estagiario(a) desempenhara:</p>' +
    '<p class="doc-atividades">' + est.atividades + '</p></div>' +
    '<div class="doc-section"><h3>HORARIOS DO ESTAGIO</h3>' +
    '<table class="doc-table-horario"><thead><tr><th>Dia</th><th>Horario Inicial</th><th>Horario Final</th></tr></thead>' +
    '<tbody>' + horariosRows + '</tbody></table></div>' +
    '<table class="doc-table-dados doc-table-full"><tr><td><strong>Cidade do estagio:</strong> ' + (est.localEstagio || emp.cidade + "/" + emp.estado) + '</td></tr></table>' +
    '<div class="doc-section"><h3>SUPERVISORES DO ESTAGIO</h3>' +
    '<table class="doc-table-dados doc-table-full">' +
    '<tr><th>Coordenador(a) — Escola</th><th>Gestor(a) — Empresa</th></tr>' +
    '<tr><td>Nome: ' + ies.orientador + '</td><td>Nome: ' + emp.supervisor + '</td></tr>' +
    '<tr><td>Tel: ' + ies.telefone + '</td><td>Tel: ' + emp.telefoneSupervisor + '</td></tr>' +
    '<tr><td>E-mail: ' + ies.email + '</td><td>E-mail: ' + emp.emailSupervisor + '</td></tr>' +
    '<tr><td>Visto: _________________________</td><td>Visto: _________________________</td></tr>' +
    '<tr><td>Data: ________________________</td><td>Data: ________________________</td></tr>' +
    '</table></div>' +
    '<p class="doc-obs">FAVOR PREENCHER TODOS OS CAMPOS E ASSINAR</p>' +
  '</div>';
}

export function gerarReciboBolsa(c: ContratoData, mesRef: string): string {
  const e = c.estudante, emp = c.empresa, est = c.estagio;
  const valor = Number(est.valorBolsa);
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("RECIBO DE PAGAMENTO DE BOLSA-AUXILIO") +
    '<p class="doc-corpo">Eu <strong>' + e.nome + '</strong>, portador(a) do CPF <strong>' + e.cpf + '</strong> recebi a importancia de <strong>R$ ' + valor.toLocaleString("pt-BR",{minimumFractionDigits:2}) + ' (' + valorExtenso(valor) + ')</strong> da empresa <strong>' + emp.razaoSocial + '</strong>, inscrita sob o CNPJ: <strong>' + emp.cnpj + '</strong>, referente ao estagio desenvolvido no mes de <strong>' + mesRef + '</strong>.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    '<div class="doc-assinaturas doc-assinaturas-center"><div class="doc-assinatura"><div class="doc-linha-assinatura"></div><p>' + e.nome + '</p><p class="doc-sub">CPF: ' + e.cpf + '</p></div></div>' +
  '</div>';
}

export function gerarRescisao(c: ContratoData, ultimoDia: string, motivo: string): string {
  const e = c.estudante, emp = c.empresa, est = c.estagio;
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("RESCISAO AO TERMO DE COMPROMISSO DE ESTAGIO") +
    '<p class="doc-corpo">A empresa <strong>' + emp.razaoSocial + '</strong>, inscrita sob o CNPJ: <strong>' + emp.cnpj + '</strong>, doravante denominada UNIDADE CONCEDENTE, por seu representante <strong>' + emp.representante + '</strong>, e de outro lado o(a) ESTAGIARIO(A) <strong>' + e.nome + '</strong>, rescindem por este instrumento o Termo de Compromisso de Estagio firmado em <strong>' + est.dataInicio + '</strong>, sendo o ultimo dia de estagio em <strong>' + (ultimoDia||"—") + '</strong>.</p>' +
    (motivo ? '<p class="doc-corpo"><strong>Motivo da Rescisao:</strong> ' + motivo + '</p>' : '') +
    '<p class="doc-corpo">As partes conferem-se mutuamente plena, total e irrevogavel quitacao de todas as obrigacoes legais assumidas. Firmam o presente instrumento em 04 (quatro) vias de igual teor e forma.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    assinaturas(["INSTITUICAO DE ENSINO","EMPRESA","ESTAGIARIO(A)","Smarter Estagios — AGENTE DE INTEGRACAO"]) +
  '</div>';
}

export function gerarReciboRescisao(c: ContratoData, diasBolsa: number, mesesRecesso: number, descontos: number): string {
  const e = c.estudante, emp = c.empresa, est = c.estagio;
  const bolsaDia = Number(est.valorBolsa) / 30;
  const bolsaProp = bolsaDia * diasBolsa;
  const recessoProp = (Number(est.valorBolsa) / 12) * mesesRecesso;
  const total = bolsaProp + recessoProp - descontos;
  const fmt = (v: number) => "R$ " + v.toLocaleString("pt-BR",{minimumFractionDigits:2});
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("RECIBO DE RESCISAO") +
    '<p class="doc-corpo">Eu <strong>' + e.nome + '</strong>, portador(a) do CPF <strong>' + e.cpf + '</strong> recebi a importancia de <strong>' + fmt(total) + ' (' + valorExtenso(Math.round(total)) + ')</strong> da empresa <strong>' + emp.razaoSocial + '</strong>, inscrita sob o CNPJ: <strong>' + emp.cnpj + '</strong>.</p>' +
    '<div class="doc-calculo">' +
    '<p>Bolsa-auxilio referente a <strong>' + diasBolsa + ' dias</strong>: <strong>' + fmt(bolsaProp) + '</strong></p>' +
    '<p>Recesso proporcional referente a <strong>' + mesesRecesso.toFixed(0) + '/12</strong>: <strong>' + fmt(recessoProp) + '</strong></p>' +
    '<p>Descontos: <strong>' + fmt(descontos) + '</strong></p>' +
    '<p class="doc-total">TOTAL: ' + fmt(total) + '</p>' +
    '</div>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    '<div class="doc-assinaturas doc-assinaturas-center"><div class="doc-assinatura"><div class="doc-linha-assinatura"></div><p>' + e.nome + '</p><p class="doc-sub">CPF: ' + e.cpf + '</p></div></div>' +
  '</div>';
}

export function gerarTermoRecesso(c: ContratoData, diasRecesso: number, dataInicioRec: string, dataFimRec: string, periodoAquisitivo: string): string {
  const e = c.estudante, emp = c.empresa;
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("TERMO DE RECESSO REMUNERADO") +
    '<p class="doc-corpo">Eu, <strong>' + e.nome + '</strong>, portador(a) do CPF: <strong>' + e.cpf + '</strong>, estagiario(a) da <strong>' + emp.razaoSocial + '</strong>, venho solicitar autorizacao para entrar em gozo de recesso remunerado, conforme art. 13 da Lei 11.788/2008, de <strong>' + diasRecesso + ' dia(s)</strong>, no periodo de <strong>' + (dataInicioRec||"—") + '</strong> a <strong>' + (dataFimRec||"—") + '</strong>, referente ao periodo estagiado de <strong>' + (periodoAquisitivo||"—") + '</strong> efetivamente cumprido.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    assinaturas([e.nome + " — ESTAGIARIO(A)", emp.razaoSocial + " — EMPRESA"]) +
  '</div>';
}

export function gerarTermoRealizacao(c: ContratoData, chTotal: number, desempenho: string): string {
  const e = c.estudante, emp = c.empresa, ies = c.instituicao, est = c.estagio;
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("TERMO DE REALIZACAO DE ESTAGIO") +
    '<p class="doc-corpo">Declaramos para os devidos fins que o(a) estudante <strong>' + e.nome + '</strong>, matriculado(a) na instituicao de ensino <strong>' + ies.razaoSocial + '</strong>, no curso de <strong>' + e.curso + '</strong>, realizou com a concedente <strong>' + emp.razaoSocial + '</strong> o estagio no periodo de <strong>' + est.dataInicio + '</strong> a <strong>' + est.dataFim + '</strong>, totalizando uma carga horaria de <strong>' + chTotal.toLocaleString("pt-BR") + ' horas</strong>, sob a supervisao de <strong>' + emp.supervisor + '</strong>.</p>' +
    '<p class="doc-corpo"><strong>Atividades realizadas:</strong></p><p class="doc-atividades">' + est.atividades + '</p>' +
    '<p class="doc-corpo">O desempenho do(a) estagiario(a) no exercicio das atividades foi considerado <strong>' + desempenho + '</strong>.</p>' +
    '<p class="doc-corpo">Colocamo-nos a disposicao por meio do telefone: <strong>' + emp.telefone + '</strong> e e-mail: <strong>' + emp.email + '</strong>.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    '<div class="doc-assinaturas doc-assinaturas-center"><div class="doc-assinatura"><div class="doc-linha-assinatura"></div><p>' + emp.razaoSocial + '</p><p class="doc-sub">EMPRESA CONCEDENTE</p></div></div>' +
  '</div>';
}

export function gerarTermoAditivo(c: ContratoData, clausulaAlterada: string, descricaoAlteracao: string, novaVigencia: string): string {
  const e = c.estudante, emp = c.empresa, ies = c.instituicao, sm = c.smarter, est = c.estagio;
  const hoje = new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter">' +
    docHeader("TERMO ADITIVO AO CONTRATO DE ESTAGIO") +
    '<p class="doc-corpo">Pelo presente instrumento particular, a empresa <strong>' + emp.razaoSocial + '</strong>, CNPJ: <strong>' + emp.cnpj + '</strong>, representada por <strong>' + emp.representante + '</strong>, denominada UNIDADE CONCEDENTE, e o(a) estudante <strong>' + e.nome + '</strong>, CPF: <strong>' + e.cpf + '</strong>, aluno(a) do curso de <strong>' + e.curso + '</strong>, com a interveniencia de <strong>' + ies.razaoSocial + '</strong>, CNPJ: <strong>' + ies.cnpj + '</strong>, celebram atraves do Agente de Integracao <strong>' + sm.razaoSocial + '</strong>, CNPJ: <strong>' + sm.cnpj + '</strong>, o presente TERMO ADITIVO, conforme Lei no 11.788/2008.</p>' +
    '<p class="doc-corpo">Este Termo Aditivo altera a clausula referente a <strong>' + (clausulaAlterada||"—") + '</strong> do TCE firmado em <strong>' + est.dataInicio + '</strong>:</p>' +
    '<div class="doc-destaque"><p>' + (descricaoAlteracao||"—") + '</p></div>' +
    (novaVigencia ? '<p class="doc-corpo">Nova vigencia: ' + novaVigencia + '.</p>' : '') +
    '<p class="doc-corpo">Permanecem inalteradas as demais clausulas do Termo de Compromisso de Estagio, do qual este Termo Aditivo passa a fazer parte integrante.</p>' +
    '<p class="doc-corpo">As partes assinam este Termo Aditivo em 04 (quatro) vias de igual teor e forma.</p>' +
    '<p class="doc-cidade-data">' + c.cidadeAssinatura + ', ' + hoje + '</p>' +
    assinaturas(["INSTITUICAO DE ENSINO","EMPRESA","ESTAGIARIO(A)","Smarter Estagios — AGENTE DE INTEGRACAO"]) +
  '</div>';
}

export function gerarContratoPrestacao(c: ContratoData, valorMensal: number, dataAssinatura: string): string {
  const emp = c.empresa, sm = c.smarter;
  const fmt = (v: number) => "R$ " + v.toLocaleString("pt-BR",{minimumFractionDigits:2});
  return '<div class="doc-smarter">' +
    docHeader("CONTRATO DE PRESTACAO DE SERVICOS DE GESTAO DE ESTAGIARIO") +
    '<p><strong>CONTRATANTE:</strong> ' + emp.razaoSocial + ', CNPJ: ' + emp.cnpj + ', com sede em ' + emp.endereco + ', ' + emp.cidade + '/' + emp.estado + ', representada por <strong>' + emp.representante + '</strong>.</p>' +
    '<p><strong>CONTRATADA:</strong> ' + sm.razaoSocial + ', CNPJ: ' + sm.cnpj + ', com sede em ' + sm.endereco + ', ' + sm.cidade + '/' + sm.estado + '.</p>' +
    '<h3>Do Objeto</h3><p><strong>Clausula 1a</strong> — O presente Contrato tem por objeto a prestacao de servicos de gestao de estagiarios para as vagas solicitadas, incluindo recrutamento, selecao, elaboracao documental e acompanhamento administrativo.</p>' +
    '<h3>Da Remuneracao</h3><p><strong>Clausula 2a</strong> — A CONTRATANTE pagara a CONTRATADA <strong>' + fmt(valorMensal) + ' (' + valorExtenso(valorMensal) + ')</strong> mensais por estagiario, incluindo seguro de vida e gestao documental.</p>' +
    '<p><strong>Clausula 3a</strong> — Pagamento no dia 05 de cada mes via PIX (CNPJ: ' + sm.cnpj + ') ou boleto. Atraso: multa de 2% + juros 1% ao mes.</p>' +
    '<h3>Das Obrigacoes</h3>' +
    '<p><strong>Clausula 4a — CONTRATANTE:</strong> informar requisitos do cargo; comunicar aprovacao de candidatos; informar caso candidato firme contrato de trabalho; fornecer materiais necessarios; informar aprovacao em ate 5 dias.</p>' +
    '<p><strong>Clausula 5a — CONTRATADA:</strong> realizar selecao conforme normas vigentes; disponibilizar acesso ao sistema; apresentar candidatos em ate 15 dias uteis da solicitacao.</p>' +
    '<h3>Da Vigencia</h3><p><strong>Clausula 6a</strong> — Vigencia por tempo indeterminado a partir da assinatura.</p>' +
    '<h3>Das Hipoteses de Rescisao</h3><p><strong>Clausula 7a</strong> — Rescisao por descumprimento ou aviso previo de 60 dias.</p>' +
    '<h3>Da Confidencialidade</h3><p><strong>Clausula 8a</strong> — Informacoes sigilosas nao serao divulgadas. Violacao: multa de R$ 5.000,00.</p>' +
    '<h3>Das Disposicoes Gerais</h3>' +
    '<p><strong>Clausula 9a</strong> — Notificacoes por e-mail tem validade de comunicacao escrita.</p>' +
    '<p><strong>Clausula 10a</strong> — Nulidade de clausulas nao prejudica as demais.</p>' +
    '<p><strong>Clausula 11a</strong> — Alteracoes somente por escrito com anuencia de ambas as partes.</p>' +
    '<p><strong>Clausula 12a</strong> — Nao constitui vinculo trabalhista entre as partes.</p>' +
    '<p><strong>Clausula 13a</strong> — Contrato irrevogavel e irretratavel, obrigando partes e seus sucessores.</p>' +
    '<p><strong>Clausula 14a</strong> — Foro: Comarca de ' + sm.cidade + ' — Capital.</p>' +
    '<p>' + sm.cidade + ', ' + dataExtenso(dataAssinatura) + '.</p>' +
    assinaturas([sm.razaoSocial + " — CNPJ: " + sm.cnpj + " (CONTRATADA)", emp.razaoSocial + " — CNPJ: " + emp.cnpj + " (CONTRATANTE)","TESTEMUNHA 1","TESTEMUNHA 2"]) +
  '</div>';
}

export const DOC_CSS = `
  .doc-smarter { font-family: Arial, sans-serif; font-size: 13px; color: #1a1a1a; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.7; }
  .doc-header { text-align: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 3px solid #0f2a5e; }
  .doc-logo { color: #0f2a5e; font-weight: 900; font-size: 18px; margin-bottom: 8px; }
  .doc-title { font-size: 15px; font-weight: 900; text-transform: uppercase; color: #0f2a5e; margin-bottom: 4px; }
  .doc-subtitle { font-size: 11px; color: #666; }
  .doc-section { margin: 16px 0; }
  .doc-section h3 { font-size: 12px; font-weight: 900; color: #0f2a5e; text-transform: uppercase; margin-bottom: 6px; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; }
  h3 { font-size: 13px; font-weight: 700; margin: 14px 0 6px; color: #0f2a5e; }
  .doc-table-dados { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 12px; }
  .doc-table-dados td.label { font-weight: 600; color: #555; white-space: nowrap; width: 160px; padding: 3px 8px 3px 0; vertical-align: top; }
  .doc-table-dados td { padding: 3px 8px; vertical-align: top; }
  .doc-table-full { border: 1px solid #ddd; }
  .doc-table-full td, .doc-table-full th { border: 1px solid #ddd; padding: 6px 10px; }
  .doc-table-full th { background: #f8fafc; font-weight: 700; text-align: center; }
  .doc-table-horario { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 12px; }
  .doc-table-horario th { background: #0f2a5e; color: white; padding: 6px 12px; text-align: center; }
  .doc-table-horario td { border: 1px solid #ddd; padding: 5px 12px; text-align: center; }
  .doc-table-horario tr:nth-child(even) td { background: #f8fafc; }
  .doc-clausulas p { margin: 9px 0; text-align: justify; }
  .doc-intro { text-align: justify; margin-bottom: 16px; }
  .doc-corpo { text-align: justify; margin: 10px 0; }
  .doc-atividades { display: block; padding: 8px 12px; background: #f8fafc; border-left: 3px solid #0f2a5e; margin: 6px 0; font-size: 12px; }
  .doc-cidade-data { text-align: right; margin-top: 24px; margin-bottom: 6px; }
  .doc-assinaturas { display: flex; gap: 30px; margin-top: 40px; flex-wrap: wrap; }
  .doc-assinaturas-center { justify-content: center; }
  .doc-assinatura { flex: 1; text-align: center; min-width: 140px; }
  .doc-linha-assinatura { border-bottom: 1px solid #333; margin-bottom: 5px; height: 40px; }
  .doc-assinatura p { margin: 2px 0; font-size: 11px; font-weight: 600; }
  .doc-sub { color: #666 !important; font-weight: 400 !important; font-size: 10px !important; }
  .doc-calculo { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px 14px; margin: 10px 0; }
  .doc-calculo p { margin: 3px 0; font-size: 12px; }
  .doc-total { font-size: 15px; font-weight: 900; color: #0f2a5e; border-top: 1px solid #ddd; padding-top: 6px; margin-top: 6px !important; }
  .doc-label { font-weight: 700; font-size: 12px; text-align: center; margin: 6px 0; }
  .doc-obs { font-size: 11px; text-align: center; font-weight: 700; margin-top: 10px; color: #666; }
  .doc-destaque { background: #fff3cd; border: 1px solid #ffc107; border-radius: 6px; padding: 10px 12px; margin: 10px 0; }
`;
