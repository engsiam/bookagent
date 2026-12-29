export type BookingStatus='pending'|'confirmed'|'completed'|'cancelled';
export interface Service{id:string;name:string;nameBn:string;price:number;durationMin:number}
export interface Booking{id:string;code:string;serviceId:string;customerName:string;phone:string;slot:string;status:BookingStatus;source:'ai-agent'|'manual';createdAt:string;note?:string}
export interface Escalation{id:string;question:string;phone?:string;createdAt:string;resolved:boolean}
