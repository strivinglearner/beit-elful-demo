(function(){
var D=window.CAFE_DATA;if(!D)return;
function $(s){return document.querySelector(s)}function $all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
var page=(location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"")||"index";if(page==="")page="index";
var cart={};try{cart=JSON.parse(localStorage.getItem("bf_cart")||"{}")}catch(e){}
function save(){try{localStorage.setItem("bf_cart",JSON.stringify(cart))}catch(e){}}
function byId(id){return D.items.filter(function(x){return x.id==id})[0]}
function totals(){var n=0,t=0;Object.keys(cart).forEach(function(k){var it=byId(k);if(it&&cart[k]>0){n+=cart[k];t+=cart[k]*it.p}});return{n:n,t:t}}
function message(sample){var m="السلام عليكم، عايز أطلب من "+D.name+":\n",tt=totals();
 if(!tt.n&&sample){m+="• فول بالزيت الحار × 2\n• طعمية سادة × 1\n• ساندوتش فول وطعمية × 1\nالإجمالي: 85 ج.م\n"}
 else{Object.keys(cart).forEach(function(k){var it=byId(k);if(it&&cart[k]>0)m+="• "+it.n+" × "+cart[k]+"\n"});m+="الإجمالي: "+tt.t+" ج.م\n"}
 return m+"العنوان: ........\nملاحظات: ........"}
function waLink(m){return "https://wa.me/"+D.whatsappNumber+"?text="+encodeURIComponent(m||("السلام عليكم، عايز أطلب من "+D.name))}
var nav=[["index","الرئيسية"],["menu","المنيو"],["about","عن المطعم"],["contact","تواصل معنا"]];
var h=$("[data-header]");if(h){var el=document.createElement("header");el.className="site-header";
 el.innerHTML='<div class="wrap header-inner"><a class="brand" href="index.html">'+D.name+'</a><nav class="main-nav">'+nav.map(function(n){return '<a href="'+n[0]+'.html"'+(n[0]===page?' class="active"':'')+'>'+n[1]+'</a>'}).join("")+'</nav><a class="btn btn-wa mini" data-wa href="#">اطلب على واتساب</a></div>';h.replaceWith(el)}
var f=$("[data-footer]");if(f){var fe=document.createElement("footer");fe.className="site-footer";fe.innerHTML='<div class="wrap"><a class="brand" href="index.html">'+D.name+'</a><p>'+D.footerRightsAr+'</p></div>';f.replaceWith(fe)}
var WA='<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.6 1 1.4 1.8 2.4 2.3.3.2.5.1.7-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>';
var fab=document.createElement("a");fab.className="fab";fab.setAttribute("data-wa","");fab.setAttribute("aria-label","واتساب");fab.href="#";fab.innerHTML=WA;document.body.appendChild(fab);
var mn=document.createElement("div");mn.className="mnav";mn.innerHTML=nav.map(function(n){return '<a href="'+n[0]+'.html"'+(n[0]===page?' class="active"':'')+'>'+n[1]+'</a>'}).join("");document.body.appendChild(mn);
var tray=document.createElement("div");tray.className="tray";tray.innerHTML='<div class="tp" id="tp" data-tp aria-hidden="true"></div><div class="wrap"><button type="button" class="tt" data-toggle aria-expanded="false" aria-controls="tp"><span data-tt></span><i aria-hidden="true">&#9650;</i></button><a class="btn btn-wa mini" data-send href="#" style="font-size:16px;padding:9px 22px">أرسل الطلب على واتساب</a></div>';document.body.appendChild(tray);
var open=false;
function setOpen(v){open=!!v&&totals().n>0;tray.classList.toggle("open",open);tray.querySelector("[data-toggle]").setAttribute("aria-expanded",open);tray.querySelector("[data-tp]").setAttribute("aria-hidden",!open)}
tray.querySelector("[data-toggle]").onclick=function(){setOpen(!open)};
document.addEventListener("click",function(e){if(open&&!tray.contains(e.target)&&!(e.target.hasAttribute&&(e.target.hasAttribute("data-a")||e.target.hasAttribute("data-r"))))setOpen(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&open){setOpen(false);tray.querySelector("[data-toggle]").focus()}});
function panel(){var rows=Object.keys(cart).filter(function(k){return byId(k)&&cart[k]>0}).map(function(k){var it=byId(k);
 return '<li><div class="in"><b>'+it.n+'</b><small>'+it.p+' ج.م للواحد</small></div><div class="q"><button data-a="'+k+'" aria-label="زيادة '+it.n+'">+</button><b>'+cart[k]+'</b><button data-r="'+k+'" aria-label="نقصان '+it.n+'">−</button></div><span class="lt">'+cart[k]*it.p+' ج.م</span><button class="rm" data-x="'+k+'" aria-label="حذف '+it.n+'">×</button></li>'}).join("");
 var tt=totals();
 return '<ul>'+rows+'</ul><div class="ft"><span>الإجمالي <b>'+tt.t+' ج.م</b></span><button type="button" class="clr" data-clr>مسح السلة</button></div>'+(tt.t&&tt.t<D.minOrder?'<p class="mo">أقل طلب للتوصيل '+D.minOrder+' ج.م</p>':'')}
function card(it){var st=it.z?'transform:scale('+it.z+');transform-origin:'+(it.o||"50% 50%"):"";
 return '<div class="card">'+(it.badge?'<span class="tag">'+it.badge+'</span>':'')+'<div class="im"><img loading="lazy" src="'+it.img+'.jpg" alt="'+it.n+'" style="'+st+'"></div><div class="b"><h3>'+it.n+'</h3><p>'+it.d+'</p><div class="row"><span class="pr">'+it.p+' ج.م</span><div class="q"><button data-a="'+it.id+'" aria-label="زيادة">+</button><b>'+(cart[it.id]||0)+'</b><button data-r="'+it.id+'" aria-label="نقصان">−</button></div></div></div></div>'}
var filter="all";
function render(){
 var g=$("[data-featured]");if(g)g.innerHTML=D.featured.map(function(i){return card(byId(i))}).join("");
 var mg=$("[data-menu]");if(mg)mg.innerHTML=D.items.filter(function(x){return filter==="all"||x.s===filter}).map(card).join("");
 var fl=$("[data-filters]");if(fl&&!fl.children.length){fl.innerHTML=D.sections.map(function(s){return '<button data-f="'+s[0]+'"'+(s[0]===filter?' class="on"':'')+'>'+s[1]+'</button>'}).join("")}
 if(fl)$all("[data-f]").forEach(function(b){b.className=b.getAttribute("data-f")===filter?"on":""});
 var tt=totals();tray.style.display=tt.n?"":"none";if(!tt.n&&open)setOpen(false);
 $("[data-tt]").innerHTML='<span class="lb">السلة: </span>'+tt.n+" أصناف · "+tt.t+" ج.م";
 tray.querySelector("[data-tp]").innerHTML=panel();
 var pv=$("[data-preview]");if(pv)pv.textContent=message(true);
 $all("[data-send]").forEach(function(a){a.href=waLink(message())});
 $all("[data-wa]").forEach(function(a){var m=a.getAttribute("data-msg");a.href=waLink(m||(tt.n?message():null));a.target="_blank";a.rel="noopener"});
 document.body.style.paddingBottom=tt.n?"0":"0";
}
document.addEventListener("click",function(e){var t=e.target;
 if(t.hasAttribute&&t.hasAttribute("data-a")){var i=t.getAttribute("data-a");cart[i]=(cart[i]||0)+1;save();render()}
 else if(t.hasAttribute&&t.hasAttribute("data-r")){var j=t.getAttribute("data-r");cart[j]=Math.max(0,(cart[j]||0)-1);save();render()}
 else if(t.hasAttribute&&t.hasAttribute("data-x")){delete cart[t.getAttribute("data-x")];save();render()}
 else if(t.hasAttribute&&t.hasAttribute("data-clr")){cart={};save();render()}
 else if(t.hasAttribute&&t.hasAttribute("data-f")){filter=t.getAttribute("data-f");render()}});
function set(sel,v){var e=$(sel);if(e)e.textContent=v}
set("[data-about-title]",D.about.title);set("[data-about-story]",D.about.story);
var vs=$("[data-values]");if(vs)vs.innerHTML=D.about.values.map(function(v){return '<div class="val"><h3>'+v[0]+'</h3><p>'+v[1]+'</p></div>'}).join("");
var rv=$("[data-reviews]");if(rv)rv.innerHTML=D.reviews.map(function(r){return '<div class="rb"><div class="m">'+r[0]+'</div><small>'+r[1]+'</small></div>'}).join("");
$all("[data-hours]").forEach(function(hs){hs.innerHTML=D.hours.map(function(x){return '<div class="hr"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join("")+'<div class="hr"><span>أقل طلب للتوصيل</span><b>'+D.minOrder+' ج.م</b></div><div class="hr"><span>الدفع</span><b>كاش عند الاستلام</b></div>'});
$all("[data-zone]").forEach(function(z){z.innerHTML='<svg viewBox="0 0 200 100" preserveAspectRatio="none"><g stroke="#b79d74" fill="none" stroke-width=".6"><path d="M0 30H200M0 65H200M40 0V100M110 0V100M160 0V100"/><circle cx="110" cy="48" r="38" stroke-dasharray="3 2" stroke="#c89b3c" stroke-width="1"/></g></svg><div class="in"><b class="disp" style="font-size:22px;color:#4e3421">منطقة التوصيل</b><br>داخل '+D.zoneKm+' كم من المطعم<br>العنوان: '+D.address+'<br>توصيل مجاني للطلبات فوق '+D.freeDeliveryOver+' ج.م</div>'});
var c=$("[data-contact]");if(c)c.innerHTML='<div class="hr"><span>الهاتف</span><b dir="ltr">'+D.phone+'</b></div><div class="hr"><span>واتساب</span><b>اطلب في أي وقت</b></div><div class="hr"><span>العنوان</span><b>'+D.address+'</b></div>';
render();
})();
