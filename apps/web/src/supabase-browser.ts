import {useEffect,useState} from "react";
export const SUPABASE_URL="https://vkwaqbhqskowhercizwz.supabase.co";
const PUBLISHABLE_KEY="sb_publishable_xx8Fu2xnvC7UPUXRCU2PDg_jgJHNzc0";
export const MCP_PUBLIC="https://radar-editais-liard.vercel.app/api/mcp";
export const MCP_PRIVATE=SUPABASE_URL+"/functions/v1/radar-institutional-mcp";
export const INSTITUTIONS={casa:"Casa da Inovação Ziraldo",sepec:"Prefeitura / SEPEC",vielas:"Instituto Vielas"} as const;
export type Institution=keyof typeof INSTITUTIONS;
export type Role="viewer"|"editor"|"admin";
export type Member={institution_id:Institution;role:Role};
export type Session={access_token:string;refresh_token:string;expires_in:number;user:{id:string;email?:string}};
export type AgentGrant={client_id:string;institution_id:Institution;can_write:boolean;expires_at:string};
function headers(token:string,init?:HeadersInit){const h=new Headers(init);h.set("apikey",PUBLISHABLE_KEY);if(token)h.set("Authorization","Bearer "+token);if(!h.has("Content-Type"))h.set("Content-Type","application/json");return h;}
export async function api<T>(path:string,token="",init:RequestInit={}):Promise<T>{
 const res=await fetch(SUPABASE_URL+path,{...init,headers:headers(token,init.headers),signal:AbortSignal.timeout(20000)});
 if(!res.ok){const messages:Record<number,string>={400:"Dados inválidos ou operação não permitida.",401:"Sessão inválida. Entre novamente.",403:"Você não possui permissão para esta operação.",409:"Já existe um registro equivalente.",429:"Muitas tentativas. Tente novamente mais tarde."};throw new Error(messages[res.status]??"Serviço indisponível (HTTP "+res.status+").");}
 const body=await res.text();return (body?JSON.parse(body):undefined) as T;
}
export const signIn=(email:string,password:string)=>api<Session>("/auth/v1/token?grant_type=password","",{method:"POST",body:JSON.stringify({email,password})});
export const signUp=(email:string,password:string)=>api<{access_token?:string;refresh_token?:string;expires_in?:number;user?:Session["user"]}>("/auth/v1/signup?redirect_to="+encodeURIComponent("https://radar-editais-liard.vercel.app"),"",{method:"POST",body:JSON.stringify({email,password})});
export const signOut=(session:Session)=>api<void>("/auth/v1/logout",session.access_token,{method:"POST"});
export function useMemorySession(){
 const [session,setSession]=useState<Session|null>(null);
 useEffect(()=>{if(!session)return;let active=true;const timer=window.setTimeout(async()=>{try{const next=await api<Session>("/auth/v1/token?grant_type=refresh_token","",{method:"POST",body:JSON.stringify({refresh_token:session.refresh_token})});if(active)setSession(next);}catch{if(active)setSession(null);}},Math.max(5000,((session.expires_in??3600)-120)*1000));return()=>{active=false;window.clearTimeout(timer);};},[session]);
 return {session,setSession};
}
const encodePath=(path:string)=>path.split("/").map(encodeURIComponent).join("/");
export async function uploadDocument(institution:Institution,file:File,token:string){
 const allowed=["application/pdf","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","image/png","image/jpeg","text/plain"];
 if(file.size>10485760||!allowed.includes(file.type))throw new Error("Use PDF, DOCX, XLSX, PNG, JPEG ou TXT de até 10 MB.");
 const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,"_").slice(-150)||"documento";
 const path=institution+"/"+crypto.randomUUID()+"/"+safe;
 const res=await fetch(SUPABASE_URL+"/storage/v1/object/radar-documents/"+encodePath(path),{method:"POST",headers:headers(token,{"Content-Type":file.type,"x-upsert":"false"}),body:file,signal:AbortSignal.timeout(60000)});
 if(!res.ok)throw new Error("Não foi possível enviar o arquivo. Confira as permissões e o formato.");
 return path;
}
export async function cleanupDocument(path:string,token:string){await api("/storage/v1/object/radar-documents",token,{method:"DELETE",body:JSON.stringify({prefixes:[path]})});}
export async function downloadDocument(path:string,token:string){
 const r=await fetch(SUPABASE_URL+"/storage/v1/object/authenticated/radar-documents/"+encodePath(path),{headers:headers(token),signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw new Error("Documento não disponível para esta conta.");
 const url=URL.createObjectURL(await r.blob());const a=document.createElement("a");a.href=url;a.download=path.split("/").pop()??"documento";a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function safeHttpUrl(value:string):string|null{try{const u=new URL(value);return u.protocol==="https:"||u.protocol==="http:"?u.href:null;}catch{return null;}}
