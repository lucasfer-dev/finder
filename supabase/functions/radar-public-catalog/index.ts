/* global Deno */
import { supabaseRequest } from "./supabase.ts";
const env={SUPABASE_URL:Deno.env.get("SUPABASE_URL"),SUPABASE_SERVICE_ROLE_KEY:Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")};
type SyncState={status:string;coverage:Record<string,unknown>;last_succeeded_at:string|null};
type Row={opportunity_id:string;title:string;source_name:string;source_url:string;official_url:string;program_code:string|null;agency:string|null;executing_agency:string|null;legal_nature:string|null;proposal_start:string|null;deadline:string|null;deadline_state:string;deadline_status:string;public_call_state:string;eligibility_criteria:string|null;first_seen_at:string};
Deno.serve(async(request:Request)=>{
 if(request.method!=="GET")return new Response(null,{status:405,headers:{Allow:"GET"}});
 try{
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"}).format(new Date());
 const params=new URLSearchParams({select:"opportunity_id,title,source_name,source_url,official_url,program_code,agency,executing_agency,legal_nature,proposal_start,deadline,deadline_state,deadline_status,public_call_state,eligibility_criteria,first_seen_at",source_id:"eq.transferegov-discricionarias",is_active:"eq.true",deadline_state:"eq.open",deadline:"gte."+today,order:"deadline.asc,opportunity_id.asc",limit:"1000"});
 const [rows,states]=await Promise.all([supabaseRequest<Row[]>(env,"opportunities?"+params,{headers:{Prefer:"count=exact"}}),supabaseRequest<SyncState[]>(env,"source_sync_state?source_id=eq.transferegov-discricionarias&select=status,coverage,last_succeeded_at&limit=1")]);
 const state=states.data[0];if(!state?.last_succeeded_at)return Response.json({error:"Primeira sincronização ainda não concluída."},{status:503});
 const total=Number(rows.response.headers.get("content-range")?.split("/")[1]??rows.data.length);
 const truncated=Number.isFinite(total)&&total>rows.data.length;
 const stale=Date.now()-Date.parse(state.last_succeeded_at)>24*3600*1000||state.status==="failed";
 const previous=state.coverage??{};
 const reasons=Array.isArray(previous.partialReasons)?previous.partialReasons.filter(x=>typeof x==="string"):[];
 if(truncated)reasons.push("Listagem limitada a 1.000 programas ativos.");
 if(stale)reasons.push("Última coleta bem-sucedida desatualizada ou nova execução com falha.");
 return Response.json({source:"Transferegov.br",integration:"official_api",storage:"supabase",updatedAt:state.last_succeeded_at,cacheStatus:stale?"stale":"fresh",syncStatus:state.status,coverage:{yearsInScope:[],yearsComplete:[],pagesRead:0,pagesAvailable:0,...previous,exhaustive:state.status==="complete"&&previous.exhaustive===true&&!truncated,partialReasons:reasons},total,opportunities:rows.data.map(x=>({id:x.opportunity_id,title:x.title,sourceName:x.source_name,sourceUrl:x.source_url,officialUrl:x.official_url,programCode:x.program_code,agency:x.agency,executingAgency:x.executing_agency,naturezaJuridica:x.legal_nature,proposalStart:x.proposal_start,deadline:x.deadline,deadlineState:x.deadline_state,deadlineStatus:x.deadline_status,publicCallState:x.public_call_state,eligibilityStatus:"not_assessed",eligibilityCriteria:x.eligibility_criteria,discoveredAt:x.first_seen_at,sourceAvailable:true,activeInSource:true,sourceSituation:null,qualification:null}))},{headers:{"Cache-Control":"public, max-age=60, s-maxage=120"}});
 }catch{return Response.json({error:"Catálogo temporariamente indisponível."},{status:503});}
});