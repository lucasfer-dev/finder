import { handleTransferegovSync } from "./sync.ts";
import { supabaseRequest } from "./supabase.ts";
const env={SUPABASE_URL:Deno.env.get("SUPABASE_URL"),SUPABASE_SERVICE_ROLE_KEY:Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")};
Deno.serve(async(request:Request)=>{
 if(request.method!=="POST")return new Response(null,{status:405,headers:{Allow:"POST"}});
 const token=request.headers.get("x-radar-cron-token")??"";
 if(!/^[a-f0-9]{64}$/.test(token))return new Response(null,{status:401});
 try{
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token)))).map(b=>b.toString(16).padStart(2,"0")).join("");
 const {data}=await supabaseRequest<{token_hash:string}[]>(env,"radar_sync_tickets?token_hash=eq."+digest+"&expires_at=gt."+encodeURIComponent(new Date().toISOString())+"&select=token_hash",{method:"DELETE",headers:{Prefer:"return=representation"}});
 if(data.length!==1)return new Response(null,{status:401});
 const internal=new Request(request.url,{method:"POST",headers:{Authorization:"Bearer "+token}});
 return await handleTransferegovSync({request:internal,env:{...env,TRANSFEREGOV_SYNC_TOKEN:token}});
 }catch{return Response.json({error:"Sincronização indisponível."},{status:503});}
});