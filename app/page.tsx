"use client";
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { useRouter } from "next/navigation";
import Chrome from "@/components/Chrome";
import Noise from "@/components/Noise";

const acts = [
  {n:"01", kicker:"THE PROBLEM", word:"AI", sub:"GENERATES", body:"Answers arrive instantly. Confidence arrives with them. Evidence often doesn't."},
  {n:"02", kicker:"THE DOUBT", word:"TRUST", sub:"IS NOT PROOF", body:"Fluent language can hide stale facts, invented citations and plausible contradictions."},
  {n:"03", kicker:"THE METHOD", word:"BREAK", sub:"IT APART", body:"Veritas decomposes an answer into claims that can be examined independently."},
  {n:"04", kicker:"THE SEARCH", word:"HUNT", sub:"BOTH SIDES", body:"We look for evidence that supports a claim — and evidence that can destroy it."},
  {n:"05", kicker:"THE VERDICT", word:"EVIDENCE", sub:"OVER CONFIDENCE", body:"Every conclusion stays attached to the reasoning that produced it."},
];

export default function Home() {
  const router=useRouter(); const [p,setP]=useState(0); const last=useRef(0);
  useEffect(()=>{
    animate(".hero-word",{opacity:[0,1],translateY:[80,0],duration:900,ease:"outExpo"});
    animate(".hero-sub",{opacity:[0,1],translateY:[35,0],delay:250,duration:900,ease:"outExpo"});
    const onScroll=()=>{
      const max=document.documentElement.scrollHeight-innerHeight;
      const next=max?scrollY/max:0; setP(next);
      if(next>.965 && last.current<=.965){ setTimeout(()=>router.push("/verify"),450); }
      last.current=next;
    };
    addEventListener("scroll",onScroll,{passive:true}); return()=>removeEventListener("scroll",onScroll);
  },[router]);
  return <main className="home">
    <Noise/><Chrome step={`${String(Math.min(5,Math.floor(p*5)+1)).padStart(2,"0")} / 05`}/>
    <div className="progress" style={{transform:`scaleX(${p})`}}/>
    <section className="intro-stage">
      <div className="liquid liquid-a"/><div className="liquid liquid-b"/>
      <div className="hero-copy">
        <div className="eyebrow">AI EVIDENCE SYSTEM / SCROLL TO INTERROGATE</div>
        <h1 className="hero-word">DON&apos;T<br/><i>TRUST</i><br/>THE ANSWER.</h1>
        <p className="hero-sub">AI can generate an answer.<br/>VERITAS demands evidence.</p>
      </div>
      <div className="scroll-cue">SCROLL<br/><span>↓</span></div>
    </section>
    <div className="acts">
      {acts.map((a,i)=><section className="act" key={a.n}>
        <div className="act-index">{a.n} / {a.kicker}</div>
        <div className={`orb orb-${i}`}/>
        <div className="act-copy">
          <div className="mega">{a.word}</div>
          <div className="outline">{a.sub}</div>
          <p>{a.body}</p>
        </div>
      </section>)}
      <section className="handoff">
        <div className="handoff-label">05 / READY</div>
        <div className="handoff-title">INTERROGATE<br/>THE ANSWER<span>.</span></div>
        <div className="handoff-status">ENTERING INVESTIGATION →</div>
      </section>
    </div>
  </main>
}