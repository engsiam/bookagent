import {services,slots} from './data';
/**
 * BookAgent brain — Part 2/3 of the series wires this to Vercel AI SDK + LLM tools.
 * Today: deterministic guardrailed engine so the product works with zero API cost,
 * never invents prices/slots, and escalates unknown questions to the owner.
 * Value rule: a wrong answer costs a customer; an escalation saves one.
 */
export interface AgentReply{text:string;action?:'booked'|'escalate'|'ask-slot'|'ask-details';bookingCode?:string}
const priceList=()=>services.map(s=>`${s.nameBn} (${s.name}) — ৳${s.price}`).join('\n');
export function agentReply(input:string):AgentReply{
 const t=input.toLowerCase();
 if(/দাম|price|কত|charge/.test(t)) return{text:`আমাদের সার্ভিস ও দাম:\n${priceList()}\nকোনটা বুক করবেন?`};
 const svc=services.find(s=>t.includes(s.name.toLowerCase())||input.includes(s.nameBn));
 if(svc) return{text:`${svc.nameBn} — ৳${svc.price}, সময় লাগবে ${svc.durationMin} মিনিট। কোন সময়ে আসবেন?\nখালি স্লট: ${slots.join(' · ')}`,action:'ask-slot'};
 if(/বুক|booking|appointment|স্লট|slot/.test(t)) return{text:`অবশ্যই! কোন সার্ভিস নেবেন?\n${priceList()}`,action:'ask-details'};
 if(/বাসায়|home|discount|ছাড়|অফার/.test(t)) return{text:'এটা আমি আন্দাজে বলবো না — মালিককে পাঠিয়ে দিচ্ছি, তিনি নিজে উত্তর দেবেন। আপনার নম্বরটা দিন, প্লিজ।',action:'escalate'};
 return{text:`আসসালামু আলাইকুম! আমি ${'Glow Studio'}-র AI সহকারী। বুকিং, দাম বা সময় — যেকোনোটা জিজ্ঞেস করুন, আমি সাথে সাথে উত্তর দিচ্ছি।`};
}
export const systemPrompt=`You are BookAgent, the booking assistant for a real small business.
Rules: only quote services/prices/slots from tools; never invent; collect service, slot, name, BD mobile (11 digits);
confirm summary before booking; escalate unknown/discount/home-service questions to the owner; reply in the customer's language (Bangla first).`;
