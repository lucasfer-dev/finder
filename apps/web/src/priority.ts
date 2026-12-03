import {assessOpportunity,type ProfileId} from "./institutional-triage.js";
export type Candidate={id:string;title:string;description:string;theme:string;deadline:string|null;status:string;live?:boolean;profile:string[];fit:string;action:string};
export function prioritize<T extends Candidate>(items:T[],profile:ProfileId,today:string,excluded:readonly string[]=[]){
 const limit=new Set(excluded);
 return items.flatMap(item=>{
  if(limit.has(item.id)||!["open","continuous","conditional"].includes(item.status)||item.deadline&&item.deadline<today)return [];
  const assessment=assessOpportunity({title:[item.title,item.description,item.theme].join(" "),naturezaJuridica:item.live?item.fit:null},profile);
  if(!assessment.matches.length)return [];
  const legalNature=profile==="sepec"?"municipal":profile==="vielas"?"osc":null;
  const compatible=legalNature===null||item.profile.includes(legalNature);
  if(item.live&&!compatible)return [];
  const days=item.deadline?Math.round((Date.parse(item.deadline)-Date.parse(today))/86400000):null;
  return [{item,matches:assessment.matches,days,compatible,urgent:days!==null&&days>=0&&days<=7}];
 }).sort((a,b)=>Number(b.urgent)-Number(a.urgent)||Number(b.compatible)-Number(a.compatible)||b.matches.length-a.matches.length||(a.days??Infinity)-(b.days??Infinity)||a.item.id.localeCompare(b.item.id));
}
