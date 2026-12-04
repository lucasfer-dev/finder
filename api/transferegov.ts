export default { async fetch(request:Request):Promise<Response>{
 if(request.method!=="GET")return new Response(null,{status:405,headers:{Allow:"GET"}});
 try{
 const response=await fetch("https://vkwaqbhqskowhercizwz.supabase.co/functions/v1/radar-public-catalog",{signal:AbortSignal.timeout(8000),headers:{Accept:"application/json"}});
 if(response.ok)return new Response(response.body,{headers:{"Content-Type":"application/json","Cache-Control":"public, max-age=0, s-maxage=120","X-Radar-Store":"supabase"}});
 }catch{/* Official live fallback below. */}
 try{const {handleTransferegovRequest}=await import("../apps/web/functions/api/transferegov.js");return await handleTransferegovRequest({request});}catch{return Response.json({error:"Catálogo oficial temporariamente indisponível.",source:"Transferegov.br"},{status:503,headers:{"Cache-Control":"no-store"}});}
}};