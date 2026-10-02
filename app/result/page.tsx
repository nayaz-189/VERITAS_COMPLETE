"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Chrome from "@/components/Chrome";
import Noise from "@/components/Noise";
import type { VerificationResult } from "@/lib/types";

export default function Result(){
 const [data,setData]=useState<VerificationResult|null>(null);
 useEffect(()=>{const raw=sessionStorage.getItem("veritas_result");if(raw)setData(JSON.parse(raw));},[]);
 if(!data)return <main className="paper-page"><Chrome step="04 / REPORT"/><div className="empty">NO INVESTIGATION FOUND.<br/><Link href="/verify">START ONE →</Link></div></main>;
 const counts=(v:string)=>data.claims.filter(c=>c.verdict===v).length;
 return <main className="result-page"><Noise/><Chrome step="04 / REPORT"/>
  <section className="report-head">
   <div><div className="section-no">04 — EVIDENCE REPORT</div><h1>INSPECT<br/><em>THE EVIDENCE.</em></h1></div>
   <div className="report-summary"><p>{data.summary}</p><div className="stats"><span><b>{data.claims.length}</b> CLAIMS</span><span><b>{counts("SUPPORTED")}</b> SUPPORTED</span><span><b>{counts("CONTRADICTED")}</b> CONTRADICTED</span></div></div>
  </section>
  <section className="claims">
   {data.claims.map((c,i)=><article className={`claim ${c.verdict.toLowerCase()}`} key={c.id}>
    <div className="claim-no">{String(i+1).padStart(2,"0")} / CLAIM</div>
    <div className="claim-main"><h2>“{c.claim}”</h2><div className="verdict">{c.verdict.replaceAll("_"," ")}</div><p>{c.explanation}</p></div>
    <div className="evidence"><div className="evidence-title">EVIDENCE / {c.evidence.length}</div>{c.evidence.map((e,j)=><a href={e.url} target="_blank" rel="noreferrer" key={j}><span>{String(j+1).padStart(2,"0")}</span><div><b>{e.title}</b><small>{e.note}</small></div><i>↗</i></a>)}</div>
   </article>)}
  </section>
  <footer className="report-foot"><div>DON&apos;T TRUST THE ANSWER.<br/><b>INSPECT THE EVIDENCE.</b></div><Link href="/verify">NEW INVESTIGATION →</Link></footer>
 </main>
}