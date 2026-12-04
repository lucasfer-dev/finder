import type { CuratedRecord } from "./curation.js";

export type DiscoveryRecord=CuratedRecord & {discovered:true};
export type DiscoverySource={name:string;status:"ok"|"unavailable";count:number;note?:string};
export type DiscoveryResponse={updatedAt:string;records:DiscoveryRecord[];sources:DiscoverySource[]};
const entities:Record<string,string>={amp:"&",quot:'"',apos:"'",nbsp:" ",ordm:"º",ordf:"ª",ndash:"–",mdash:"—",aacute:"á",agrave:"à",acirc:"â",atilde:"ã",eacute:"é",ecirc:"ê",iacute:"í",oacute:"ó",ocirc:"ô",otilde:"õ",uacute:"ú",ccedil:"ç",Aacute:"Á",Atilde:"Ã",Eacute:"É",Ecirc:"Ê",Oacute:"Ó",Otilde:"Õ",Ccedil:"Ç"};
export function decode(value:string){return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(all,key:string)=>{if(key.startsWith("#")){const code=key[1]?.toLowerCase()==="x"?parseInt(key.slice(2),16):Number(key.slice(1));return Number.isInteger(code)&&code>=0&&code<=0x10ffff?String.fromCodePoint(code):all;}return entities[key]??all;});}
const plain=(v:string)=>decode(v.replace(/<[^>]*>/g,"")).replace(/\s+/g," ").trim();
const norm=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const relevant=/inova|tecnolog|digital|empreend|educa|cientific|ciencia|laborat|pesquisa aplicada|desenvolvimento regional|desenvolvimento economico|inclusao|juventude|mulher|capacitacao|inteligencia artificial|dados|gestao publica/;
const excluded=/hospital|forense|policial|saude|oncolog|agropecu|agritech|foodtech/;
export function callKey(agency:string,title:string){const n=title.match(/(?:^|[^\d])(\d{1,3})\s*\/\s*(20\d{2})/);if(!n)return "";const org=agency.toLowerCase().includes("faperj")?"faperj":agency.toLowerCase().includes("cnpq")?"cnpq":"";return org?org+"-"+Number(n[1])+"-"+n[2]:"";}
export function parseCalls(html:string,agency:"FAPERJ"|"CNPq",base:string,year:number):DiscoveryRecord[]{
 const links=new Map<string,string>();
 for(const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a\s*>/gi)){
  const title=plain(m[4]);let url:URL;try{url=new URL(decode(m[1]??m[2]??m[3]),base);}catch{continue;}
  if(url.protocol!=="https:"||url.username||url.password)continue;
  if(agency==="FAPERJ"?!(["faperj.br","www.faperj.br"].includes(url.hostname)&&/\/rp\/downloads\//i.test(url.pathname)):!(url.hostname==="www.gov.br"&&/\/cnpq\/pt-br\/chamadas\/todas-as-chamadas\/chamadas-20\d{2}\/chamada-no-/i.test(url.pathname)))continue;
  if(!title||title.length>400)continue;
  if(/^(edital|chamada)\b/i.test(title)&&callKey(agency,title)){if(!links.has(url.href))links.set(url.href,title);}
  else if(agency==="FAPERJ"&&links.has(url.href)&&/^[a-zçãéáíóú]/.test(title)&&!/^confira|^veja|^resultado|^retifica|^acesse/i.test(title)){const previous=links.get(url.href)!;if(previous.length+title.length<400)links.set(url.href,previous+title);}
 }
 const seen=new Set<string>();const out:DiscoveryRecord[]=[];
 for(const [url,title] of links){
  const key=callKey(agency,title);const y=Number(key.slice(-4));const t=norm(title);
  if(!key||seen.has(key)||y<year-1||y>year+1||!relevant.test(t)||excluded.test(t))continue;
  seen.add(key);
  out.push({id:"discovery-"+key,title,agency,theme:"Pesquisa, educação e inovação — triagem temática",value:"A confirmar no instrumento",unit:"Descoberta automática de publicação oficial",deadline:null,status:"verify",profile:[],fit:"Proponente e vigência a confirmar",description:"Publicação localizada no catálogo oficial. A presença na lista não confirma prazo aberto, valor ou elegibilidade para a Casa ou SEPEC.",action:"Abrir a publicação oficial e conferir o cronograma vigente, as retificações e a natureza jurídica do proponente. Avaliar articulação acadêmica quando exigida.",url,year:y,discovered:true});
 }
 return out.sort((a,b)=>(b.year??0)-(a.year??0)||b.id.localeCompare(a.id)).slice(0,35);
}
export function mergeDiscoveries(curated:CuratedRecord[],discovered:DiscoveryRecord[]){
 const keys=new Set(curated.map(x=>callKey(x.agency,x.title)).filter(Boolean));
 const urls=new Set(curated.map(x=>x.url));
 return discovered.filter(x=>!keys.has(callKey(x.agency,x.title))&&!urls.has(x.url));
}
