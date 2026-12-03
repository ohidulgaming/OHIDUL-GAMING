import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore, collection, query, where, orderBy, getDocs } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';
document.getElementById('year').textContent=new Date().getFullYear();
const root=document.getElementById('posts'); let all=[];
function render(items){root.innerHTML=items.length?items.map(p=>`<article class="post-card"><img src="${esc(p.image||'assets/ohidul-gaming-logo.png')}" alt="${esc(p.title)}"><div class="post-info"><span class="tag">${esc(p.category||'BUSSID')}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary||'নতুন ডাউনলোড ও বিস্তারিত তথ্য দেখতে পোস্টটি খুলুন।')}</p><a href="post.html?id=${encodeURIComponent(p.id)}">বিস্তারিত ও ডাউনলোড →</a></div></article>`).join(''):'<div class="empty">এখনো কোনো পোস্ট প্রকাশ করা হয়নি। শিগগিরই নতুন পোস্ট আসছে।</div>'}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
try{if(firebaseConfig.apiKey.startsWith('YOUR_'))throw Error('config');const app=initializeApp(firebaseConfig);const db=getFirestore(app);const snap=await getDocs(query(collection(db,'posts'),where('published','==',true),orderBy('createdAt','desc')));all=snap.docs.map(d=>({id:d.id,...d.data()}));render(all)}catch(e){root.innerHTML='<div class="empty">ওয়েবসাইট সেটআপ সম্পূর্ণ হলে এখানে পোস্ট দেখা যাবে। Firebase সেটআপের জন্য README-BN.md অনুসরণ করো।</div>'}
document.getElementById('search').addEventListener('input',e=>{const s=e.target.value.toLowerCase();render(all.filter(p=>(p.title+' '+p.summary+' '+p.category).toLowerCase().includes(s)))});
document.querySelectorAll('[data-filter]').forEach(a=>a.addEventListener('click',()=>{const c=a.dataset.filter;render(all.filter(p=>(p.category||'').toLowerCase().includes(c.toLowerCase())))}));
