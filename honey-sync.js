(function(){
'use strict';
var C=window.SUPABASE_CONFIG;if(!C)return;
var H={apikey:C.anonKey,Authorization:'Bearer '+C.anonKey};
function get(path){return fetch(C.url+'/rest/v1/'+path,{headers:H}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var ICON='<svg class="w-12 h-12 text-amber-300" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5L17.5 8 12 11.5 6.5 8 12 4.5zM6 9.8l5 3.1v6.2l-5-3.1V9.8zm12 6.2l-5 3.1v-6.2l5-3.1v6.2z"/></svg>';
var cur='ج.م',wa='',brand='';

function setBrand(name){
  if(!name)return;brand=name;
  var pats=[[/\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062a\u062c\u0627\u0631\u064a\u0629\s*\(Example Brand\)/g,name],[/\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062a\u062c\u0627\u0631\u064a\u0629\s*[\u2022|]\s*Example Brand/g,name],[/Example Brand/g,name],[/\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062a\u062c\u0627\u0631\u064a\u0629/g,name],[/^\s*\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629\s*$/g,name],[/EXAMPLE BRAND/g,name]];
  function fix(t){pats.forEach(function(p){t=t.replace(p[0],p[1])});return t}
  function apply(){
    document.title=fix(document.title);
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];
    while((n=w.nextNode())){if(n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName))continue;if(/Example Brand|EXAMPLE BRAND|\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629/.test(n.nodeValue))list.push(n)}
    list.forEach(function(n){n.nodeValue=fix(n.nodeValue)});
  }
  apply();
  var sub=document.querySelector('#navbar a span[class*="tracking-widest"]');
  var subSet=function(){if(!sub)return;var m=window.matchMedia('(max-width:639px)').matches;sub.style.whiteSpace=m?'nowrap':'';sub.textContent=m?brand:(brand+' \u2022 Royal Honey')};
  subSet();
  if(!window.__brandSub){window.__brandSub=1;window.addEventListener('resize',subSet)}
  if(!window.__brandFix){
    var t=null,run=function(){clearTimeout(t);t=setTimeout(function(){if(/Example Brand|EXAMPLE BRAND|\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629/.test(document.body.innerHTML))apply()},120)};
    window.__brandFix=new MutationObserver(run);
    window.__brandFix.observe(document.body,{childList:true,subtree:true,characterData:true});
    [400,1200,3000].forEach(function(ms){setTimeout(apply,ms)});
  }
}

function setLogo(url){
  if(!url)return;
  var mark=document.querySelector('#navbar a > div');
  if(mark){mark.className='w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-amber-500/30 border border-amber-200/50 group-hover:scale-105 transition-transform';mark.innerHTML='<img src="'+esc(url)+'" alt="'+esc(brand||'logo')+'" class="w-full h-full object-cover">'}
  var l=document.querySelector('link[rel~="icon"]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}
  l.type='image/webp';l.href=url;
}

function card(p,first){
  var price=Number(p.price),priceTxt=price?price.toLocaleString('en-US',{maximumFractionDigits:2})+' '+esc(cur):'السعر عند الطلب';
  var badge=p.badge?'<span class="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-bold">'+esc(p.badge)+'</span>':'<span></span>';
  var size=p.size_label?'<span class="text-stone-300 text-xs font-bold">'+esc(p.size_label)+'</span>':'<span></span>';
  var vis=p.image_url
    ?'<div class="w-32 h-32 mx-auto my-4 rounded-3xl overflow-hidden border border-amber-300/40 shadow-inner"><img src="'+esc(p.image_url)+'" alt="'+esc(p.name)+'" loading="lazy" class="w-full h-full object-cover"></div>'
    :'<div class="w-24 h-24 mx-auto my-4 rounded-3xl bg-gradient-to-br from-amber-300/25 to-amber-900/20 border border-amber-300/40 flex items-center justify-center shadow-inner">'+ICON+'</div>';
  var btn=p.in_stock
    ?'<button type="button" data-add class="w-full py-3.5 rounded-2xl liquid-btn text-obsidian font-black text-sm flex items-center justify-center gap-2"><span>أضف إلى السلة</span></button>'
    :'<button type="button" disabled class="w-full py-3.5 rounded-2xl bg-white/10 text-stone-400 font-black text-sm cursor-not-allowed">نفدت الكمية</button>';
  return '<div class="product-card-3d liquid-glass rounded-3xl p-7 flex flex-col justify-between reveal active group" data-pid="'+esc(p.id)+'">'+
    '<div class="relative z-10"><div class="flex justify-between items-center mb-6">'+badge+size+'</div>'+vis+
    '<h3 class="text-2xl font-black text-white text-center mt-4">'+esc(p.name)+'</h3>'+
    (p.description?'<p class="text-stone-300 text-sm text-center mt-3 leading-relaxed font-tajawal">'+esc(p.description)+'</p>':'')+'</div>'+
    '<div class="mt-8 pt-6 border-t border-white/10 relative z-10"><div class="flex items-center justify-between mb-4"><span class="text-xs text-stone-400">السعر للعبوة</span><span class="text-2xl font-black text-gold-gradient">'+priceTxt+'</span></div>'+btn+'</div></div>';
}

function renderProducts(list){
  var grid=document.querySelector('#products .grid');if(!grid)return;
  grid.innerHTML=list.map(card).join('');
  grid.querySelectorAll('.liquid-glass').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--x',(e.clientX-r.left)+'px');el.style.setProperty('--y',(e.clientY-r.top)+'px')})});
  grid.querySelectorAll('.product-card-3d').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var rx=(((e.clientY-r.top)-r.height/2)/(r.height/2))*-7,ry=(((e.clientX-r.left)-r.width/2)/(r.width/2))*7;c.style.transform='perspective(1000px) rotateX('+rx+'deg) rotateY('+ry+'deg) scale3d(1.02,1.02,1.02)'});
    c.addEventListener('mouseleave',function(){c.style.transform='perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'});
  });
  grid.querySelectorAll('[data-add]').forEach(function(b){
    b.addEventListener('click',function(){
      var p=list.find(function(x){return x.id===b.closest('[data-pid]').dataset.pid});
      var label=p.name+(p.size_label?' ('+p.size_label+')':'');
      window.addToCart(label,Number(p.price)||0);
    });
  });
}

function patchCart(){
  try{cart.length=0}catch(e){}
  window.updateCartUI=function(){
    var container=document.getElementById('cart-items-container'),badge=document.getElementById('cart-badge'),totalEl=document.getElementById('cart-total'),sum=document.getElementById('selected-summary');
    var q=cart.reduce(function(s,i){return s+i.qty},0),t=cart.reduce(function(s,i){return s+i.price*i.qty},0);
    badge.textContent=q;totalEl.textContent=t+' '+cur;
    if(!cart.length){container.innerHTML='<p class="text-center text-stone-400 text-sm py-12 font-tajawal">سلة المشتريات فارغة حالياً.</p>';if(sum)sum.value='لم يتم اختيار منتجات بعد';return}
    container.innerHTML=cart.map(function(i,idx){return '<div class="p-4 rounded-2xl bg-black/45 border border-white/10 flex items-center justify-between gap-3"><div><h4 class="text-sm font-bold text-white">'+esc(i.name)+'</h4><span class="text-xs text-amber-300 font-bold">'+(i.price?i.price+' '+esc(cur):'السعر عند الطلب')+'</span></div><div class="flex items-center gap-2 bg-white/5 rounded-xl p-1 border border-white/10"><button onclick="changeQty('+idx+', -1)" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-obsidian font-bold text-xs transition-colors">-</button><span class="text-xs font-black w-5 text-center">'+i.qty+'</span><button onclick="changeQty('+idx+', 1)" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-obsidian font-bold text-xs transition-colors">+</button></div></div>'}).join('');
    if(sum)sum.value=cart.map(function(i){return i.name+' × '+i.qty}).join(' | ')+(t?' (الإجمالي: '+t+' '+cur+')':'');
  };
  window.updateCartUI();
}

function patchOrder(){
  var f=document.getElementById('order-form');if(!f)return;
  var ph=document.getElementById('customer-phone');if(ph)ph.placeholder='01XXXXXXXXX';
  var ci=document.getElementById('customer-city');if(ci)ci.placeholder='مثال: القاهرة - مدينة نصر';
  if(!wa)return;
  f.addEventListener('submit',function(e){
    e.stopImmediatePropagation();e.preventDefault();
    if(!cart.length){window.showToast('اختر منتج الأول من المتجر');return}
    var g=function(id){return (document.getElementById(id).value||'').trim()};
    var msg='طلب جديد'+(brand?' - '+brand:'')+'\n\nالمنتجات: '+document.getElementById('selected-summary').value+'\nالاسم: '+g('customer-name')+'\nالتليفون: '+g('customer-phone')+'\nالمدينة / العنوان: '+g('customer-city')+(g('customer-notes')?'\nملاحظات: '+g('customer-notes'):'');
    var url='https://wa.me/'+wa+'?text='+encodeURIComponent(msg);
    var fb=document.getElementById('feedback-details');
    document.querySelector('#order-feedback p.font-bold').textContent='✓ جاهز للإرسال على واتساب';
    fb.innerHTML='اضغط الزر لإرسال طلبك للتاجر على واتساب: <a href="'+url+'" target="_blank" rel="noopener" class="underline font-black text-emerald-300">إرسال الطلب على واتساب</a>';
    document.getElementById('order-feedback').classList.remove('hidden');
    window.open(url,'_blank');
    f.reset();cart.length=0;window.updateCartUI();
  },true);
}

Promise.all([get('honey_products?select=*&order=sort_order.asc,created_at.asc'),get('honey_settings?select=*&id=eq.1')]).then(function(r){
  var s=(r[1]&&r[1][0])||{};
  cur=s.currency||cur;wa=(s.whatsapp||'').replace(/\D/g,'');
  patchCart();
  if(r[0]&&r[0].length)renderProducts(r[0]);
  setBrand(s.brand_name);
  setLogo(s.logo_url);
  patchOrder();
}).catch(function(){/* keep the static page as is */});
})();
