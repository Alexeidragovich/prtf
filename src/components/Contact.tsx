"use client";
import { useState } from "react";
import { Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Reveal from "./Reveal";
const EMAIL=process.env.NEXT_PUBLIC_CONTACT_EMAIL, WA=process.env.NEXT_PUBLIC_WHATSAPP;
export default function Contact(){
  const [state,setState]=useState<"idle"|"sending"|"ok"|"err">("idle");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); const f=e.currentTarget; const d=new FormData(f);
    if(d.get("website")) return; // honeypot
    setState("sending");
    const {error}=await supabase.from("messages").insert({name:String(d.get("name")).trim(),email:String(d.get("email")).trim(),message:String(d.get("message")).trim()});
    if(error){setState("err")} else {setState("ok"); f.reset()}
  }
  const field="w-full rounded border border-white/15 bg-panel px-3 py-2.5 text-sm focus:border-accent";
  return(<section id="contact" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
  <h2 className="h2">Contact</h2>
  <div className="mt-8 grid gap-10 lg:grid-cols-2">
    <form onSubmit={submit} className="space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
      <label className="block text-sm">Name<input name="name" required maxLength={100} className={field}/></label>
      <label className="block text-sm">Email<input name="email" type="email" required maxLength={200} className={field}/></label>
      <label className="block text-sm">Message<textarea name="message" required minLength={5} maxLength={2000} rows={5} className={field}/></label>
      <button disabled={state==="sending"} className="btn btn-primary disabled:opacity-50"><Send size={16}/>{state==="sending"?"Sending":"Send message"}</button>
      <p role="status" className="font-mono text-sm">{state==="ok"&&<span className="text-accent">Message sent. I&apos;ll reply soon.</span>}{state==="err"&&<span className="text-red-400">Message not sent. Try again or email me directly.</span>}</p>
    </form>
    <ul className="space-y-3 font-mono text-sm">
      <li><a className="btn btn-ghost w-full" href="https://github.com/Alexeidragovich" target="_blank" rel="noopener noreferrer"><Github size={16}/>GitHub</a></li>
      <li><a className="btn btn-ghost w-full" href="https://linkedin.com/in/ahmed-tayeb-yosof" target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>LinkedIn</a></li>
      {EMAIL&&<li><a className="btn btn-ghost w-full" href={`mailto:${EMAIL}`}><Mail size={16}/>Email</a></li>}
      {WA&&<li><a className="btn btn-ghost w-full" href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/>WhatsApp</a></li>}
    </ul>
  </div></Reveal></section>);}
