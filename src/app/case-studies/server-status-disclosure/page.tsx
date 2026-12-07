import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
export const metadata={title:"Apache Server-Status Exposure in a Financial Institution"};
const Sec=({t,children}:{t:string;children:React.ReactNode})=>(<section className="border-t border-white/10 py-8"><h2 className="font-mono text-lg font-bold text-accent">{t}</h2><div className="mt-3 space-y-3 text-ink/85">{children}</div></section>);
const Code=({children}:{children:string})=><pre className="overflow-x-auto rounded border border-white/10 bg-panel p-4 font-mono text-sm text-accent">{children}</pre>;
const TL=["Found the exposed endpoint during passive review.","Searched for an official security contact and a security.txt file.","No official reporting channel existed.","Contacted the institution through its public support page.","Was advised to visit a branch in person.","Report saved and documented.","Later verified as fixed."];
export default function Page(){return(<><main className="mx-auto max-w-3xl px-5 py-16">
<Link href="/" className="inline-flex items-center gap-2 font-mono text-sm hover:text-cyan"><ArrowLeft size={16}/>Back to portfolio</Link>
<div className="mt-8 rounded-lg border border-white/10 bg-panel p-6">
  <p className="font-mono text-xs text-cyan">Report by Ahmed El-tayeb Yosof | Status: Resolved | Institution name withheld</p>
  <h1 className="mt-3 font-mono text-2xl font-bold text-white sm:text-3xl">Apache Server-Status Exposure in a Financial Institution</h1>
  <dl className="mt-6 grid grid-cols-2 gap-4 font-mono text-sm sm:grid-cols-3">
    <div><dt className="text-ink/50">Severity</dt><dd className="font-bold text-yellow-400">Medium</dd></div>
    <div><dt className="text-ink/50">CVSS</dt><dd className="font-bold text-white">5.3</dd></div>
    <div><dt className="text-ink/50">Weakness</dt><dd className="font-bold text-white">CWE-200 Information Exposure</dd></div>
  </dl></div>
<Sec t="Summary"><p>I found a publicly accessible <code className="font-mono text-cyan">/server-status</code> endpoint on a financial institution&apos;s web server. It required no login.</p></Sec>
<Sec t="Impact"><p>The page exposed live Apache worker status, active requests, client IP addresses, internal URLs, and server uptime. An attacker could use this for reconnaissance, targeted phishing, and planning denial-of-service attacks.</p></Sec>
<Sec t="Proof of concept (redacted)"><Code>{`GET /server-status HTTP/1.1
Host: [REDACTED]

HTTP/1.1 200 OK
Content-Type: text/html
(mod_status output shown)`}</Code><p>No sensitive user data was accessed. I did nothing beyond reconnaissance.</p></Sec>
<Sec t="Remediation"><p>Disable mod_status in production, or restrict it to localhost and require authentication:</p><Code>{`<Location "/server-status">
    SetHandler server-status
    Require ip 127.0.0.1
</Location>`}</Code></Sec>
<Sec t="Disclosure timeline"><ol className="space-y-2 border-l border-accent/40 pl-5">{TL.map(x=><li key={x}>{x}</li>)}</ol></Sec>
<Sec t="Lesson learned"><p>Good intentions are not enough when there is nowhere to send a report. A security.txt file and a clear disclosure policy turn a stranger&apos;s warning into a fast fix. Financial institutions across Africa should publish both.</p></Sec>
</main><Footer/></>)}
