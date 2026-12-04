import {describe,it,expect} from "vitest";
import {parseCalls,mergeDiscoveries} from "./discovery.js";
describe("descoberta de chamadas oficiais",()=>{
 it("decodifica títulos, preserva a fonte e nunca presume vigência",()=>{
 const html='<a href="rp/downloads/edital.pdf">Edital FAPERJ N&ordm; 40/2026 - Inova&ccedil;&atilde;o</a><a href="https://evil.example/rp/downloads/edital.pdf">Edital FAPERJ Nº 41/2026 - Tecnologia</a>';
 const items=parseCalls(html,"FAPERJ","https://faperj.br/?id=28.5.7",2026);
 expect(items).toHaveLength(1);expect(items[0].title).toContain("Inovação");expect(items[0].status).toBe("verify");expect(items[0].deadline).toBeNull();expect(items[0].profile).toEqual([]);expect(items[0].url).toBe("https://faperj.br/rp/downloads/edital.pdf");expect(mergeDiscoveries([{...items[0],id:"curado",url:"https://faperj.br/"}],items)).toHaveLength(0);
 });
 it("aceita chamadas CNPq no portal oficial, não links de compartilhamento",()=>{
 const url="https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-39-2026/chamada-publica-cnpq-N-39-2026";
 const html='<a href="'+url+'">Chamada Pública CNPq nº 39/2026 - Inovação tecnológica</a><a href="https://example.org/?url='+url+'">Chamada 40/2026 - Inovação</a>';
 expect(parseCalls(html,"CNPq","https://www.gov.br/cnpq",2026)).toHaveLength(1);
 });
});
