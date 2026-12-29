import type {Service,Booking} from './types';
export const business={name:'Glow Studio',tagline:'Salon & Grooming · Dhaka',phone:'+880 1XXX-XXXXXX',hours:'সকাল ১০টা — রাত ৯টা'};
export const services:Service[]=[
{id:'haircut',name:'Haircut',nameBn:'চুল কাটা',price:400,durationMin:40},
{id:'facial',name:'Facial',nameBn:'ফেসিয়াল',price:1200,durationMin:60},
{id:'beard',name:'Beard Trim',nameBn:'দাড়ি ট্রিম',price:250,durationMin:25},
{id:'color',name:'Hair Color',nameBn:'চুলের রং',price:2500,durationMin:90}];
export const slots=['আজ বিকাল ৪টা','আজ সন্ধ্যা ৬টা','আজ রাত ৮টা','কাল সকাল ১১টা','কাল দুপুর ১টা'];
export const seedBookings:Booking[]=[
{id:'1',code:'BK-1041',serviceId:'facial',customerName:'রুমা আক্তার',phone:'017XXXXXXXX',slot:'আজ বিকাল ৪টা',status:'confirmed',source:'ai-agent',createdAt:new Date().toISOString()},
{id:'2',code:'BK-1042',serviceId:'haircut',customerName:'তানভীর হাসান',phone:'018XXXXXXXX',slot:'আজ সন্ধ্যা ৬টা',status:'pending',source:'ai-agent',createdAt:new Date().toISOString()}];
