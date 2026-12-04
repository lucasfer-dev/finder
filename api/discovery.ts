import {parseCalls,type DiscoveryResponse,type DiscoverySource,type DiscoveryRecord} from "../apps/web/src/discovery.js";

const sources=[{name:"FAPERJ",url:"https://faperj.br/?id=28.5.7"},{name:"CNPq",url:"https://www.gov.br/cnpq/pt-br/chamadas/abertas-para-submissao"}] as const;
async function collect(source:typeof sources[number]):Promise<{state:DiscoverySource;records:DiscoveryRecord[]}>{
 try{
  const r=await fetch(source.url,{signal:AbortSignal.timeout(12000),headers:{Accept:"text/html","User-Agent":"RadarEditais/1.0 (consulta de publicacoes oficiais)"}});
  if(!r.ok)throw new Error("HTTP "+r.status);
  const body=await r.text();if(body.length>3000000)throw new Error("Página excede limite");
  const records=parseCalls(body,source.name,r.url||source.url,new Date().getUTCFullYear());
  if(!records.length)return {state:{name:source.name,status:"unavailable",count:0,note:"Nenhuma chamada temática extraída; formato ou conteúdo não confirmado."},records:[]};
  return {state:{name:source.name,status:"ok",count:records.length},records};
 }catch{return {state:{name:source.name,status:"unavailable",count:0,note:"Não foi possível consultar o portal nesta execução."},records:[]};}
}
export default {async fetch(request:Request):Promise<Response>{
 if(request.method!=="GET")return new Response(null,{status:405,headers:{Allow:"GET"}});
 const results=await Promise.all(sources.map(collect));const payload:DiscoveryResponse={updatedAt:new Date().toISOString(),records:results.flatMap(x=>x.records),sources:results.map(x=>x.state)};
 return Response.json(payload,{headers:{"Cache-Control":"public, max-age=60, s-maxage=1800, stale-while-revalidate=300"}});
}};
