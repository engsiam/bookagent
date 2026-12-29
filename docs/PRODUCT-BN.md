# BookAgent — Product Plan (Shohrab-এর নির্দেশনা অনুযায়ী)
এটা শুধু tutorial project না: live production, client demo, sellable product, GitHub proof, LinkedIn throw — সব একসাথে। প্রতি video part = repo-তে real release।

## Business problem
ছোট ব্যবসায় customer message আসে রাতে/ব্যস্ত সময়ে; reply দেরি = order অন্য দোকানে। Staff দিয়ে 24/7 reply খরচসাপেক্ষ, আর ভুল দাম/সময় বললে বিশ্বাস নষ্ট।
## Solution / Outcome
AI Agent chat-এ booking confirm করে, অজানা প্রশ্ন মালিককে পাঠায়, dashboard-এ আয়+summary। Outcome: বেশি booking, কম staff চাপ, পরিষ্কার হিসাব। Value-for-money pitch: "দিনে ১টা হারানো booking ফিরলেই মাসের খরচ উঠে যায়।"
## Target customer
Salon/clinic/grooming/repair/coaching — যেখানে appointment/booking-ই আয়। প্রথমে BD pilot ১টা আসল ব্যবসা, তারপর USA ছোট ব্যবসা (WagScout pipeline-এর সাথে মিলিয়ে)।
## Monetisation
Setup fee + monthly subscription; pilot free/কম দামে proof, তারপর paid। কোনো paid infra revenue-এর আগে না — free tier (Vercel/Supabase) দিয়ে শুরু।
## Success gate
Pilot ব্যবসায় ১৪ দিনে agent দিয়ে ≥২০টা আসল booking + মালিকের "চালিয়ে যাবো" — তাহলেই sell push; না হলে pivot।
