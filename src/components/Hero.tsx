"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, FolderGit2, Mail } from "lucide-react";
const LINES = ["$ whoami\nahmed // pentester + full-stack dev // omdurman, sudan","$ nmap -sV target\n80/tcp open http Apache httpd\n443/tcp open ssl/http","$ curl -I https://target/server-status\nHTTP/1.1 200 OK  <-- report it, don't abuse it","$ ./disclose --responsibly\nreport saved. fix verified."];
export default function Hero() {
  const [i,setI]=useState(0); const [n,setN]=useState(0);
  useEffect(()=>{ const full=LINES[i]; if(n<full.length){const t=setTimeout(()=>setN(n+1),28);return()=>clearTimeout(t)} const t=setTimeout(()=>{setI((i+1)%LINES.length);setN(0)},1800);return()=>clearTimeout(t)},[i,n]);
  return (
  <header className="relative overflow-hidden">
    <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"/>
    <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-28 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="font-mono text-sm text-accent">Omdurman, Sudan</p>
        <h1 className="mt-3 font-mono text-4xl font-bold leading-tight text-white sm:text-5xl">Ahmed El-tayeb Yosof</h1>
        <p className="mt-3 font-mono text-cyan">Penetration Tester | Full-Stack Developer | Ethical Hacker</p>
        <p className="mt-6 max-w-lg text-lg text-ink/80">I don&apos;t just find bugs. I document them, report them responsibly, and help fix them.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary"><FolderGit2 size={16}/>View my work</a>
          <a href="/cv.pdf" download className="btn btn-ghost"><Download size={16}/>Download CV</a>
          <a href="#contact" className="btn btn-ghost"><Mail size={16}/>Contact me</a>
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-panel shadow-[0_0_60px_rgba(0,255,136,.08)]" role="img" aria-label="Animated terminal">
        <div className="flex gap-1.5 border-b border-white/10 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-500/70"/><span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70"/><span className="h-2.5 w-2.5 rounded-full bg-accent/70"/></div>
        <pre className="min-h-[190px] whitespace-pre-wrap p-5 font-mono text-sm text-accent">{LINES[i].slice(0,n)}<span className="animate-pulse">_</span></pre>
      </div>
    </div>
  </header>);
}
