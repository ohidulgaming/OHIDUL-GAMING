# OHIDUL GAMING — GitHub Pages Website

তোমার দেওয়া OHIDUL GAMING লোগো `assets/ohidul-gaming-logo.png` হিসেবে যুক্ত করা হয়েছে। এটি GitHub Pages-এ হোস্ট করার জন্য HTML/CSS/JavaScript এবং Firebase ব্যবহার করে তৈরি।

## কী কী আছে
- মোবাইল-ফ্রেন্ডলি প্রিমিয়াম ডার্ক ডিজাইন
- হোমপেজ, ক্যাটাগরি, সার্চ, পোস্ট ডিটেইল পেজ
- Admin login, পোস্ট তৈরি/এডিট/ডিলিট, Draft/Publish
- থাম্বনেইল Firebase Storage-এ আপলোড
- একাধিক Download link
- Firebase Firestore-এ পোস্ট সংরক্ষণ

## ১) Firebase সেটআপ (একবার করতে হবে)
1. https://console.firebase.google.com এ গিয়ে নতুন Project তৈরি করো।
2. Project settings → General → Your apps → Web app তৈরি করো।
3. Firebase config কপি করে `firebase-config.js`-এর `YOUR_...` জায়গাগুলোতে বসাও। এই ফাইল Public হবে; এখানে কোনো private service-account key বা password বসাবে না।
4. Build → Authentication → Get started → Email/Password চালু করো।
5. Authentication → Users → Add user দিয়ে নিজের Admin email/password তৈরি করো। Public sign-up পেজ নেই; কাউকে এই credentials দেবে না।
6. Build → Firestore Database তৈরি করে Rules ট্যাবে `firestore.rules` ফাইলের নিয়ম বসিয়ে Publish করো।
7. Build → Storage চালু করে Rules ট্যাবে `storage.rules` বসিয়ে Publish করো।

**নিরাপত্তা নোট:** এই Starter-এ Firestore write permission authenticated Firebase user-দের দেওয়া। তাই Firebase Authentication-এর Users তালিকায় শুধু নিজের Admin account রাখবে; অন্য কাউকে user হিসেবে যোগ করবে না। Production ব্যবহারের আগে চাইলে Admin UID-ভিত্তিক Firestore/Storage rules আরও কড়াভাবে সেট করা উচিত।

## ২) GitHub-এ Public করা
1. GitHub-এ নতুন repository তৈরি করো, যেমন `ohidul-gaming` এবং Public নির্বাচন করো।
2. এই ZIP extract করে ভেতরের সব ফাইল repository-র root-এ upload করো (index.html root-এ থাকবে)।
3. Repository → Settings → Pages → Build and deployment → Deploy from a branch নির্বাচন করো।
4. Branch `main`, folder `/ (root)` দিয়ে Save করো।
5. কিছুক্ষণ পর GitHub Pages URL তৈরি হবে।

## ৩) পোস্ট প্রকাশ
1. তোমার ওয়েবসাইটের `admin.html` পেজ খোলো।
2. Firebase-এ তৈরি করা Admin email/password দিয়ে Login করো।
3. শিরোনাম, ক্যাটাগরি, বিবরণ, থাম্বনেইল, Download link দিয়ে Save Post করো।
4. Publish checkbox চালু থাকলে পোস্ট Public হবে; বন্ধ থাকলে Draft থাকবে।

## গুরুত্বপূর্ণ
- GitHub Pages শুধু static frontend host করে; Admin login ও post database Firebase দিয়ে চলে।
- প্রথমবার Firebase config না বসালে পোস্ট লোড হবে না।
- Firebase Storage-এর জন্য billing/region availability অনুযায়ী Google Cloud billing setup চাইতে পারে।
- GitHub repository Public হলে `firebase-config.js`-সহ সব frontend code দেখা যাবে; Firebase web config স্বাভাবিকভাবেই client-side। নিরাপত্তা Firestore/Storage Rules ও Authentication দিয়ে নিশ্চিত করতে হবে।
- GitHub Pages-এ নিজস্ব domain চাইলে GitHub Pages settings থেকে পরে যুক্ত করতে পারবে।
