/* ===== ALL SETTINGS LIVE HERE ===== */
const CONFIG={
brand:"AGNIVEDA.FARMS",tagline:"Dhairya se bana ghee.",
wa:"919632497841",                       // WhatsApp number with country code, no +
contactEmail:"supportagniveda@gmail.com", // TODO: put your separate business-contact email if you have one
supportEmail:"supportagniveda@gmail.com",
sizes:[{id:"500g",label:"500 g",kg:0.5},{id:"1kg",label:"1 kg",kg:1},{id:"2kg",label:"2 kg",kg:2}],
products:{
 cow:{name:"Cow Ghee",perKg:1800,page:"cow-ghee.html",tone:"#e9b232",blurb:"A2 Bilona Cow Ghee. Golden, aromatic and everyday-friendly, churned from cultured curd and clarified slowly.",
  images:{main:"cow-ghee.jpg","500g":"cow-ghee-500g.jpg","1kg":"cow-ghee-1kg.jpg","2kg":"cow-ghee-2kg.jpg"},fb:{main:"img01.jpg","500g":"img02.jpg","1kg":"img01.jpg","2kg":"img02.jpg"}},
 buffalo:{name:"Buffalo Ghee",perKg:1550,page:"buffalo-ghee.html",tone:"#f1d489",blurb:"Rich, creamy and full-bodied. Churned from cultured curd and clarified slowly.",
  images:{main:"buffalo-ghee.jpg","500g":"buffalo-ghee-500g.jpg","1kg":"buffalo-ghee-1kg.jpg","2kg":"buffalo-ghee-2kg.jpg"}}
},
promo:{enabled:true,popup:true,showOnce:"session", // "session" | "forever" | "always"
 code:"NEWYEAR5",pct:5,expires:"2027-01-31",stack:false,
 headline:"Celebrate the New Year with AGNIVEDA.FARMS",
 body:"Be among our first 100 customers and enjoy an exclusive 5% introductory offer. Use code NEWYEAR5 in your cart. Final eligibility is confirmed by our team on WhatsApp.",
 cta:"Shop Now",ctaLink:"shop.html",bg:"img04.jpg"}
};
