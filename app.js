/* ====== EDIT HERE ====== */
const CFG={wa:"919632497841",mail:"supportagniveda@gmail.com",amazon:"",flipkart:"",brand:"Agniveda"};
const SIZES=[{id:"100",n:"100 g",p:349,t:"Trial jar"},{id:"200",n:"200 g",p:649,t:"Everyday pick"},{id:"500",n:"500 g",p:1499,t:"Most loved",b:1},{id:"1000",n:"1 kg",p:2899,t:"Best value"}];
/* ======================= */
const $=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN");
let cart=JSON.parse(localStorage.getItem("agc")||"{}");
const save=()=>{localStorage.setItem("agc",JSON.stringify(cart));draw()};
const add=(id,d=1)=>{cart[id]=Math.max(0,(cart[id]||0)+d);if(!cart[id])delete cart[id];save()};
const cur=location.pathname.split("/").pop()||"index.html";
const nav=[["index.html","Home"],["shop.html","Shop"],["about.html","Our Story"],["help.html","Help"],["contact.html","Contact"]];
document.body.insertAdjacentHTML("afterbegin",`<header><div class="w nav"><a class="logo" href="index.html">AGNIVEDA<small>A2 BILONA GHEE</small></a><button class="burger" aria-label="Menu" onclick="$('.links').classList.toggle('open')">☰</button><nav class="links">${nav.map(n=>`<a href="${n[0]}" class="${cur==n[0]?'on':''}">${n[1]}</a>`).join("")}<button class="cartb" onclick="tog(1)">Cart<b id="cn">0</b></button></nav></div></header>
<div id="ov" onclick="tog(0)"></div><aside id="dr"><header>Your cart<button onclick="tog(0)" aria-label="Close">×</button></header><div id="items"></div><div id="ft"></div></aside>
<a class="wa" href="https://wa.me/${CFG.wa}?text=Hi%20Agniveda%2C%20I%20want%20to%20know%20more" target="_blank" aria-label="WhatsApp">✆</a>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="w g3"><div><h4>Agniveda</h4><p>Hand-churned A2 Bilona Ghee, made slowly from cultured curd the Vedic way. Small batches. Nothing added.</p><p style="margin-top:12px">FSSAI Lic. No: <i>add here</i></p></div><div><h4>Explore</h4><a href="shop.html">Shop</a><a href="about.html">Our Story</a><a href="help.html">Help &amp; Support</a><a href="contact.html">Contact</a></div><div><h4>Support</h4><a href="https://wa.me/${CFG.wa}">WhatsApp +91 9632497841</a><a href="mailto:${CFG.mail}">${CFG.mail}</a><a href="privacy.html">Privacy Policy</a></div></div><div class="w" style="margin-top:36px;opacity:.6">© ${new Date().getFullYear()} Agniveda. All rights reserved.</div></footer>`);
function tog(o){$("#dr").classList.toggle("open",o);$("#ov").classList.toggle("open",o)}
function draw(){const ks=Object.keys(cart),q=ks.reduce((a,k)=>a+cart[k],0),t=ks.reduce((a,k)=>a+cart[k]*SIZES.find(s=>s.id==k).p,0);$("#cn").textContent=q;
$("#items").innerHTML=ks.length?ks.map(k=>{const s=SIZES.find(x=>x.id==k);return`<div class="ci"><div><b>A2 Bilona Ghee ${s.n}</b><br><small>${inr(s.p)} each</small></div><div class="qty"><button onclick="add('${k}',-1)">−</button>${cart[k]}<button onclick="add('${k}',1)">+</button></div></div>`}).join(""):"<p style='padding:30px 0'>Cart khali hai. Shop se ghee add karein.</p>";
const msg=encodeURIComponent("Namaste Agniveda! I want to order:\n"+ks.map(k=>`• A2 Bilona Ghee ${SIZES.find(x=>x.id==k).n} × ${cart[k]}`).join("\n")+`\nTotal: ${inr(t)}\n\nName:\nAddress & Pincode:`);
$("#ft").innerHTML=ks.length?`<div class="tot"><span>Total</span><span>${inr(t)}</span></div><a class="btn" style="background:#25d366;color:#fff" target="_blank" href="https://wa.me/${CFG.wa}?text=${msg}">Order on WhatsApp</a>${CFG.amazon?`<a class="btn o" target="_blank" href="${CFG.amazon}">Buy on Amazon</a>`:""}${CFG.flipkart?`<a class="btn o" target="_blank" href="${CFG.flipkart}">Buy on Flipkart</a>`:""}<small>Delivery charges &amp; final confirmation WhatsApp par milenge.</small>`:""}
function shop(el,n){el.innerHTML=SIZES.map(s=>`<div class="pc ${s.b?'best':''}">${s.b?'<span class="tag">Most loved</span>':''}<div class="jar">${s.n}</div><h3>${s.n}</h3><small>${s.t} · A2 Bilona Ghee</small><div class="pr">${inr(s.p)}</div><button class="btn" onclick="add('${s.id}');tog(1)">Add to cart</button></div>`).join("")}
document.querySelectorAll("[data-shop]").forEach(e=>shop(e));draw();
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.15});document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const cf=$("#cf");if(cf)cf.onsubmit=e=>{e.preventDefault();const d=new FormData(cf);location.href=`https://wa.me/${CFG.wa}?text=`+encodeURIComponent(`Name: ${d.get("n")}\nPhone: ${d.get("p")}\nMessage: ${d.get("m")}`)};
