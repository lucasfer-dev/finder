import {describe,it,expect} from "vitest";
import {prioritize,type Candidate} from "./priority.js";
const base:Candidate={id:"a",title:"Inclusão digital e tecnologia",description:"Computadores para laboratório",theme:"Educação",deadline:"2026-12-06",status:"open",profile:["municipal"],live:true,fit:"Administração Pública Municipal",action:"Consultar instrumento"};
describe("prioridades institucionais",()=>{
 it("exclui oportunidades encerradas, arquivadas e sem relação temática",()=>{expect(prioritize([base,{...base,id:"expired",deadline:"2026-12-02"},{...base,id:"closed",status:"restricted"},{...base,id:"unrelated",title:"Rodovias",description:"Pavimentação",theme:"Transportes"},{...base,id:"dismissed"}],"casa","2026-12-03",["dismissed"]).map(x=>x.item.id)).toEqual(["a"]);});
 it("não recomenda programa oficial de natureza incompatível ao proponente",()=>{expect(prioritize([base],"vielas","2026-12-03")).toEqual([]);expect(prioritize([base],"sepec","2026-12-03")).toHaveLength(1);});
 it("prioriza prazo próximo e conserva fonte editorial como tal",()=>{const result=prioritize([{...base,id:"later",deadline:"2027-01-10"},{...base,id:"editorial",live:false,deadline:"2026-12-04",status:"conditional"}],"casa","2026-12-03");expect(result[0].item.id).toBe("editorial");expect(result[0].item.live).toBe(false);expect(result[0].urgent).toBe(true);});
});
