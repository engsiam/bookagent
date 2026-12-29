import {NextResponse} from 'next/server';
import {agentReply} from '@/lib/agent';
export async function POST(req:Request){const{message}=await req.json().catch(()=>({message:''}));
 if(!message||typeof message!=='string') return NextResponse.json({error:'message required'},{status:400});
 return NextResponse.json(agentReply(message.slice(0,500)));}
