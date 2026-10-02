"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Chrome from "@/components/Chrome";
import Noise from "@/components/Noise";

const phases=["DECOMPOSING ANSWER","CLAIMS DETECTED","SEARCHING EVIDENCE","SEARCHING FOR CONTRADICTIONS","CROSS-EXAMINING SOURCES","ASSEMBLING VERDICT"];
export default function Predictor(){
 const [phase,setPhase]=useState(0); const [error,setError]=useState(""); const router=useRouter();
 useEffect(()=>{
  const input=sessionStorage.getItem("veritas_input"); if(!input){router.replace("/verify");return;}
  let alive=true; const timer=setInterval(()=>setPhase(x=>Math.min(x+1,phases.length-1)),620);
  fetch("/api/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:input})})
   .then(async r=>{if(!r.ok)throw new Error("Verification failed");return r.json()})
   .then(data=>{if(!alive)return; sessionStorage.setItem("veritas_result",JSON.stringify(data));setPhase(phases.length-1);setTimeout(()=>router.push("/result"),800)})
   .catch(e=>{if(alive)setError(e.message)});
  return()=>{alive=false;clearInterval(timer)};
 },[router]);
 return <main className="predict-page"><Noise/><Chrome step="03 / PREDICTOR"/>
  <div className="predict-grid">
   <div className="predict-left"><div className="section-no light">03 — EVIDENCE ENGINE</div><h1>THE ANSWER<br/>IS UNDER<br/><i>PRESSURE.</i></h1></div>
   <div className="machine">
    <div className="machine-core"><span>{String(phase+1).padStart(2,"0")}</span><b>{phases[phase]}</b></div>
    {phases.map((x,i)=><div className={`phase ${i<=phase?"active":""}`} key={x}><span>0{i+1}</span><strong>{x}</strong><small>{i<phase?"COMPLETE":i===phase?"RUNNING":"QUEUED"}</small></div>)}
    {error&&<div className="machine-error">{error} — RETURN TO INPUT.</div>}
   </div>
  </div>
  <div className="pulsebar"><span style={{width:`${((phase+1)/phases.length)*100}%`}}/></div>
 </main>
}