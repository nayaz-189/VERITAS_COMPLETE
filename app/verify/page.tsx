"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Chrome from "@/components/Chrome";
import Noise from "@/components/Noise";

const demo=`Python was first released in 1991. The language was created by Guido van Rossum. Python was named after the snake.`;
export default function Verify(){
 const [text,setText]=useState(""); const router=useRouter();
 const go=()=>{if(!text.trim())return; sessionStorage.setItem("veritas_input",text.trim()); router.push("/predictor");};
 return <main className="paper-page"><Noise/><Chrome step="02 / INVESTIGATION"/>
  <section className="verify-head">
   <div className="section-no">02 — INTERROGATE</div>
   <h1>PASTE THE<br/><em>ANSWER.</em></h1>
   <p>VERITAS will separate factual claims and cross-examine them individually — searching for support and deliberately for contradiction.</p>
  </section>
  <section className="input-zone">
   <textarea autoFocus value={text} onChange={e=>setText(e.target.value)} maxLength={20000} placeholder="PASTE AN AI-GENERATED RESPONSE HERE…"/>
   <div className="input-meta"><span>CHARACTERS / {text.length.toLocaleString()} — LIMIT 20,000</span><button onClick={()=>setText(demo)}>LOAD DEMO</button><button className="verify-btn" disabled={!text.trim()} onClick={go}>VERIFY <b>→</b></button></div>
  </section>
  <div className="ticker">DECOMPOSE / SEARCH / CONTRADICT / CROSS-EXAMINE / REPORT /</div>
 </main>
}