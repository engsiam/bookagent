import {seedBookings,services} from "@/lib/data";
export default function Dashboard(){
 const revenue=seedBookings.filter(b=>b.status!=="cancelled").reduce((a,b)=>a+(services.find(s=>s.id===b.serviceId)?.price??0),0);
 return(<main><nav><b>BookAgent</b><span>Owner Dashboard</span><a href="/">← Customer site</a></nav>
 <section className="hero"><h1>আজকের ব্যবসা, এক নজরে।</h1><p className="sub">AI Agent রাতে যে booking নিয়েছে, সকালে এখানেই দেখুন — কে আসছে, কত টাকা, কোথায় আপনার উত্তর দরকার।</p>
 <div className="stats"><div><b>{seedBookings.length}</b><span>আজকের booking</span></div><div><b>৳{revenue}</b><span>সম্ভাব্য আয়</span></div><div><b>{seedBookings.filter(b=>b.status==="pending").length}</b><span>অপেক্ষমাণ</span></div></div></section>
 <section className="card"><h2>সব booking</h2>{seedBookings.map(b=>{const s=services.find(x=>x.id===b.serviceId);return(
  <div className="row" key={b.id}><div><b>{b.code} · {b.customerName}</b><small>{s?.nameBn} · {b.slot} · {b.phone}</small></div><span>৳{s?.price}</span><em>{b.status}</em></div>)})}
 <p className="fine">Demo data — Part 4-এ Supabase live data, Part 5-এ confirm/complete/cancel action ও দিনের AI summary আসবে।</p></section></main>)}
