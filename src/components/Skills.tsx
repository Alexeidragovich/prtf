import { Terminal, Radar, Bug, Skull, Activity, Database, FolderSearch, Code2, Server } from "lucide-react";
import Reveal from "./Reveal";
const T=[["Burp Suite",Bug],["Nmap",Radar],["Nikto",Activity],["Metasploit",Skull],["Wireshark",Activity],["SQLmap",Database],["Gobuster",FolderSearch],["Linux",Terminal],["Python",Code2],["Supabase",Server],["PostgreSQL",Database]] as const;
export default function Skills(){return(<section id="tools" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
<h2 className="h2">Skills &amp; tools</h2>
<ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{T.map(([n,I])=>(<li key={n} className="flex items-center gap-3 rounded border border-white/10 bg-panel px-4 py-3 font-mono text-sm hover:border-cyan/60"><I size={18} className="text-accent"/>{n}</li>))}</ul></Reveal></section>);}
