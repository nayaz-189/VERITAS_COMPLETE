import { NextResponse } from "next/server";
import type { ClaimResult, VerificationResult, Verdict } from "@/lib/types";

const known: {test:RegExp; verdict:Verdict; explanation:string; evidence:{title:string;url:string;note:string}[]}[] = [
 {test:/python.*first released.*1991|first released.*1991.*python/i,verdict:"SUPPORTED",explanation:"The claim matches Python's documented release history.",evidence:[{title:"Python — General Python FAQ",url:"https://docs.python.org/3/faq/general.html",note:"Official Python documentation describes Python's origins and early public release."}]},
 {test:/created by guido van rossum|guido van rossum.*created/i,verdict:"SUPPORTED",explanation:"Python's official history identifies Guido van Rossum as its creator.",evidence:[{title:"Python — General Python FAQ",url:"https://docs.python.org/3/faq/general.html",note:"Official documentation identifies Guido van Rossum as Python's creator."}]},
 {test:/python.*named after.*snake|named after.*snake.*python/i,verdict:"CONTRADICTED",explanation:"The documented origin of the name is the BBC comedy series Monty Python's Flying Circus, not the snake.",evidence:[{title:"Python — General Python FAQ",url:"https://docs.python.org/3/faq/general.html",note:"Official documentation explains the Monty Python origin of the language's name."}]}
];

function splitClaims(text:string){
 return text.replace(/\s+/g," ").split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>12).slice(0,12);
}
export async function POST(req:Request){
 try{
  const body=await req.json(); const text=String(body?.text||"").trim();
  if(!text)return NextResponse.json({error:"Text is required"},{status:400});
  const parts=splitClaims(text);
  const claims:ClaimResult[]=parts.map((claim,i)=>{
   const hit=known.find(k=>k.test.test(claim));
   if(hit)return {id:i+1,claim,verdict:hit.verdict,explanation:hit.explanation,evidence:hit.evidence};
   const verifiable=/\b(is|are|was|were|has|have|will|founded|released|created|born|located|percent|million|billion|\d{4})\b/i.test(claim);
   return {id:i+1,claim,verdict:verifiable?"INSUFFICIENT_EVIDENCE":"UNVERIFIABLE",
    explanation:verifiable?"This MVP identified a factual claim but has no connected live search provider to establish sufficient evidence. It is deliberately not labeled true or false.":"This statement is primarily subjective, predictive, or not independently testable as written.",
    evidence:[]};
  });
  const contradicted=claims.filter(c=>c.verdict==="CONTRADICTED").length;
  const supported=claims.filter(c=>c.verdict==="SUPPORTED").length;
  const result:VerificationResult={original:text,claims,createdAt:new Date().toISOString(),
   summary:`${claims.length} independently examinable claim${claims.length===1?"":"s"} detected. ${supported} supported and ${contradicted} contradicted by the included evidence set. Unresolved claims remain explicitly unresolved rather than receiving a fabricated confidence score.`};
  return NextResponse.json(result);
 }catch{return NextResponse.json({error:"Invalid request"},{status:400})}
}