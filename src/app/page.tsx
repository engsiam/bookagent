"use client";
import {useState} from "react";
import {business,services} from "@/lib/data";
type Msg={from:"ai"|"user";text:string};
export default function Page(){
 const [msgs,setMsgs]=useState<Msg[]>([{from:"ai",text:"আসসালামু আলাইকুম! আমি Glow Studio-র AI সহকারী। বুকিং করতে সার্ভিসের নাম লিখুন, অথবা দাম জিজ্ঞেস করুন।"}]);
 const [input,setInput]=useState("");const [busy,setBusy]=useState(false);
 async function send(text=input){if(!text.trim()||busy)return;setMsgs(m=>[...m,{from:"user",text}]);setInput("");setBusy(true);
  try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text})});const d=await r.json();setMsgs(m=>[...m,{from:"ai",text:d.text??"দুঃখিত, আবার বলুন।"}]);}
  catch{setMsgs(m=>[...m,{from:"ai",text:"সংযোগে সমস্যা — একটু পরে আবার চেষ্টা করুন।"}]);}setBusy(false);}
 return(<main>
  <nav><b>BookAgent</b><span className="live">● AI Agent Online</span><a href="/dashboard">মালিকের ড্যাশবোর্ড →</a></nav>
  <section className="hero"><p className="eyebrow">{business.name} · {business.tagline}</p>
   <h1>রাত ২টায় message এলেও<br/><em>booking মিস হবে না।</em></h1>
   <p className="sub">Customer chat করলেই AI Agent সার্ভিস বুঝে, খালি স্লট দেখিয়ে, নাম-নম্বর নিয়ে booking confirm করে — মালিক সকালে dashboard-এ সব দেখেন। Missed message মানেই lost order; BookAgent সেটাই বন্ধ করে।</p>
   <div className="stats"><div><b>24/7</b><span>উত্তর, ছুটি নেই</span></div><div><b>&lt;5s</b><span>প্রথম reply</span></div><div><b>0</b><span>আন্দাজে উত্তর*</span></div></div>
   <p className="fine">*অজানা প্রশ্নে agent আন্দাজ করে না — মালিককে পাঠায়।</p></section>
  <section className="grid"><div className="card"><h2>সার্ভিস ও দাম</h2>{services.map(s=>(
   <div className="row" key={s.id}><div><b>{s.nameBn}</b><small>{s.name} · {s.durationMin} মিনিট</small></div><span>৳{s.price}</span>
   <button onClick={()=>send(`${s.nameBn} বুক করতে চাই`)}>বুকিং করুন</button></div>))}</div>
  <div className="card chat"><h2>AI Agent-এর সাথে chat</h2><div className="msgs">{msgs.map((m,i)=><p key={i} className={m.from}>{m.text}</p>)}</div>
   <div className="composer"><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="লিখুন: ফেসিয়ালের দাম কত?"/>
   <button onClick={()=>send()} disabled={busy}>{busy?"…":"পাঠান"}</button></div></div></section>
  <section className="value"><h2>মালিকের লাভটা কোথায়?</h2><div className="grid3">
   <div><b>হারানো order ফেরত</b><p>রাতে/ব্যস্ত সময়ে আসা message-ও booking হয়ে যায়।</p></div>
   <div><b>Staff খরচ কম</b><p>একই প্রশ্নের উত্তর বারবার দিতে মানুষ লাগে না।</p></div>
   <div><b>সব হিসাব এক জায়গায়</b><p>Dashboard-এ booking, আয়, দিনের summary — খাতা খুঁজতে হয় না।</p></div></div></section>
 </main>)}
