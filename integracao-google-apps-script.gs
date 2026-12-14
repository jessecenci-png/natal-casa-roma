/**
 * Natal na Casa Romã 2026 — serviço privado de confirmações.
 *
 * COLE este conteúdo em Extensões > Apps Script da planilha de respostas.
 * Em seguida: Implantar > Nova implantação > Aplicativo da Web.
 * Executar como: você. Acesso: qualquer pessoa.
 * Copie o endereço /exec e insira na constante ENDPOINT em index.html.
 *
 * Não publique a URL da planilha ou dados de convidados no repositório.
 */
const FAMILIAS = 'Familias';
const PESSOAS = 'Pessoas';
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    if (!e || !e.parameter || !e.parameter.payload) throw new Error('Payload ausente');
    const d = JSON.parse(e.parameter.payload);
    const id = plain_(d.id, 90);
    const nome = plain_(d.nome, 120);
    const telefone = plain_(d.telefone, 30);
    const presenca = d.presenca === 'Sim' ? 'Sim' : d.presenca === 'Não' ? 'Não' : '';
    if (!/^[a-zA-Z0-9-]{10,90}$/.test(id)||!nome||!telefone||!presenca) throw new Error('Dados inválidos');
    if (!/^[0-9()+.\s-]{8,30}$/.test(telefone)) throw new Error('Telefone inválido');
    const acomp=presenca==='Sim'&&Array.isArray(d.acompanhantes)?d.acompanhantes:[];
    if(acomp.length>20)throw new Error('Limite de acompanhantes');
    const idade=presenca==='Sim'?age_(d.idade):'';
    const guests=acomp.map(g=>[plain_(g.nome,120),age_(g.idade)]);
    if(guests.some(x=>!x[0]))throw new Error('Acompanhante incompleto');
    const book=SpreadsheetApp.openById('1vlPsJsMgu6zlq4MK9DMdVQqBStAVBcjb7DNsbVO9o5I');
    const f=book.getSheetByName(FAMILIAS),p=book.getSheetByName(PESSOAS);
    if(!f||!p)throw new Error('Abas não encontradas');
    const ids=f.getLastRow()>1?f.getRange(2,1,f.getLastRow()-1,1).getValues():[];
    if(ids.some(r=>r[0]===id))return ContentService.createTextOutput('OK');
    const now=new Date(),total=presenca==='Sim'?1+guests.length:0;
    f.appendRow([id,now,nome,telefone,presenca,idade,guests.length,total,'']);
    if(presenca==='Sim'){
      const rows=[[id,now,nome,idade,'Responsável',nome,telefone]]
        .concat(guests.map(g=>[id,now,g[0],g[1],'Acompanhante',nome,telefone]));
      p.getRange(p.getLastRow()+1,1,rows.length,7).setValues(rows);
    }
    return ContentService.createTextOutput('OK');
  } catch(err) { console.error(err); return ContentService.createTextOutput('ERRO'); }
  finally { try{lock.releaseLock();}catch(_){} }
}
function doGet(e){
  const id=e&&e.parameter?String(e.parameter.id||''):'';
  const cb=e&&e.parameter?String(e.parameter.callback||''):'';
  if(!/^[A-Za-z_$][\w$]{0,100}$/.test(cb))return ContentService.createTextOutput('Invalid callback');
  let received=false;
  if(/^[a-zA-Z0-9-]{10,90}$/.test(id)){
    const f=SpreadsheetApp.openById('1vlPsJsMgu6zlq4MK9DMdVQqBStAVBcjb7DNsbVO9o5I').getSheetByName(FAMILIAS);
    if(f&&f.getLastRow()>1){
      received=!!f.getRange(2,1,f.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findNext();
    }
  }
  return ContentService.createTextOutput(cb+'('+JSON.stringify({received:received})+')')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function plain_(value,max){
  const s=String(value===null||value===undefined?'':value).trim().slice(0,max);
  return /^[=+\-@]/.test(s)?"'"+s:s;
}
function age_(value){
  const a=Number(value);if(!Number.isInteger(a)||a<0||a>120)throw new Error('Idade inválida');return a;
}
