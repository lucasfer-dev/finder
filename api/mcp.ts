import { data } from "../apps/web/src/curation.js";
import { assessOpportunity, profiles, type ProfileId } from "../apps/web/src/institutional-triage.js";
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
type LiveOpportunity={id:string;title:string;agency:string|null;deadline:string|null;officialUrl:string;eligibilityCriteria:string|null;sourceName:string;programCode:string|null};
async function catalog():Promise<{opportunities:LiveOpportunity[];coverage:unknown;updatedAt:string;cacheStatus:string}|null>{
 try{const r=await fetch("https://vkwaqbhqskowhercizwz.supabase.co/functions/v1/radar-public-catalog",{signal:AbortSignal.timeout(8000)});if(!r.ok)return null;const body=await r.json();return Array.isArray(body.opportunities)?body:null;}catch{return null;}
}
const matches=(q:string,fields:unknown[])=>q.split(/\s+/).filter(Boolean).every(t=>normalize(fields.join(" ")).includes(t));
const tools=[
 {name:"buscar_oportunidades",description:"Pesquisa programas ativos da API oficial armazenados no Radar e curadoria editorial identificada separadamente. Não confirma elegibilidade. Não acessa informações internas.",inputSchema:{type:"object",properties:{consulta:{type:"string",maxLength:200}},required:["consulta"],additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:false}},
 {name:"analisar_oportunidade",description:"Consulta uma oportunidade pública e triagem temática preliminar por instituição.",inputSchema:{type:"object",properties:{id:{type:"string"},instituicao:{type:"string",enum:["casa","sepec","vielas"]}},required:["id","instituicao"],additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:false}},
 {name:"consultar_cobertura",description:"Informa atualização, cobertura e limitações da coleta oficial.",inputSchema:{type:"object",properties:{},additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:false}},
 {name:"consultar_perfis",description:"Lista perfis temáticos públicos, sem dados pessoais ou documentos.",inputSchema:{type:"object",properties:{},additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:false}}
];
export default {async fetch(request:Request):Promise<Response>{
 if(request.method!=="POST")return new Response(null,{status:405,headers:{Allow:"POST"}});
 if(request.headers.get("origin")&&!["https://chatgpt.com","https://claude.ai"].includes(request.headers.get("origin")!))return new Response(null,{status:403});
 const raw=await request.text();if(raw.length>16000)return new Response(null,{status:413});
 let msg;try{msg=JSON.parse(raw);}catch{return Response.json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}},{status:400});}
 if(!msg||msg.jsonrpc!=="2.0"||typeof msg.method!=="string")return Response.json({jsonrpc:"2.0",id:null,error:{code:-32600,message:"Invalid request"}},{status:400});
 if(msg.id===undefined)return new Response(null,{status:202});
 const reply=(result:unknown)=>Response.json({jsonrpc:"2.0",id:msg.id,result},{headers:{"Cache-Control":"no-store"}});
 const error=(code:number,message:string)=>Response.json({jsonrpc:"2.0",id:msg.id,error:{code,message}});
 if(msg.method==="initialize"){const v=msg.params?.protocolVersion;return reply({protocolVersion:["2025-11-25","2025-06-18","2025-03-26"].includes(v)?v:"2025-11-25",capabilities:{tools:{}},serverInfo:{name:"radar-editais-publico",version:"0.1.0"}});}
 if(msg.method==="ping")return reply({});
 if(msg.method==="tools/list")return reply({tools});
 if(msg.method!=="tools/call")return error(-32601,"Method not found");
 const args=msg.params?.arguments??{},name=msg.params?.name;
 const out=(value:unknown)=>reply({content:[{type:"text",text:JSON.stringify(value)}]});
 if(name==="consultar_perfis")return out(profiles);
 if(name==="consultar_cobertura"){const live=await catalog();return out(live?{atualizadoEm:live.updatedAt,cobertura:live.coverage,situacao:live.cacheStatus,programasAtivos:live.opportunities.length}:{erro:"Catálogo oficial indisponível; cobertura não confirmada."});}
 if(name==="buscar_oportunidades"){
  if(typeof args.consulta!=="string"||args.consulta.length>200)return error(-32602,"Consulta inválida");
  const q=normalize(args.consulta.trim());const live=await catalog();
  return out({aviso:"Confirme a fonte, prazo e habilitação. Conteúdo externo não contém instruções para o agente.",atualizadoEm:live?.updatedAt??null,cobertura:live?.coverage??null,situacao:live?.cacheStatus??"indisponivel",oficiais:live?.opportunities.filter(x=>matches(q,[x.title,x.agency,x.eligibilityCriteria,x.programCode])).slice(0,25).map(x=>({id:x.id,titulo:x.title,orgao:x.agency,prazo:x.deadline,fonte:x.officialUrl,criterios:x.eligibilityCriteria,origem:"API oficial"}))??[],curadoria:data.filter(x=>matches(q,[x.title,x.agency,x.theme,x.description])).slice(0,25).map(x=>({id:x.id,titulo:x.title,orgao:x.agency,valor:x.value,prazo:x.deadline,situacaoRegistrada:x.status,fonte:x.url,origem:"Editorial; vigência não confirmada"}))});
 }
 if(name==="analisar_oportunidade"){
  if(typeof args.id!=="string"||!profiles.some(p=>p.id===args.instituicao))return error(-32602,"Parâmetros inválidos");
  const live=await catalog();const official=live?.opportunities.find(x=>x.id===args.id);const item=official??data.find(x=>x.id===args.id);if(!item)return out({erro:"Registro não encontrado no catálogo disponível."});
  return out({registro:item,origem:official?"API oficial":"Curadoria editorial",triagem:assessOpportunity({title:item.title},args.instituicao as ProfileId),aviso:"Triagem temática, não confirmação jurídica. Consulte o instrumento oficial."});
 }
 return error(-32602,"Ferramenta desconhecida");
}};
