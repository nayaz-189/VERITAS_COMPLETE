"use client";
import Link from "next/link";
export default function Chrome({step="01 / ORIGIN"}:{step?:string}) {
  return <header className="chrome">
    <Link className="brand" href="/">VERITAS<span className="dot">●</span></Link>
    <div className="step">{step}</div>
    <Link className="interrogate" href="/verify">INTERROGATE AN ANSWER <span>↗</span></Link>
  </header>
}