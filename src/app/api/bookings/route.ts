import {NextResponse} from 'next/server';
import {seedBookings} from '@/lib/data';
// Part 4+: persists to Supabase (see supabase/schema.sql). Demo mode returns seed + validates input.
export async function GET(){return NextResponse.json({bookings:seedBookings});}
export async function POST(req:Request){const b=await req.json().catch(()=>null);
 if(!b?.serviceId||!b?.customerName||!/^01\d{9}$/.test(b?.phone??'')||!b?.slot)
  return NextResponse.json({error:'service, name, valid BD mobile (01XXXXXXXXX) and slot required'},{status:422});
 return NextResponse.json({booking:{...b,id:crypto.randomUUID(),code:'BK-'+Math.floor(1000+Math.random()*9000),status:'pending',source:'ai-agent',createdAt:new Date().toISOString()}},{status:201});}
