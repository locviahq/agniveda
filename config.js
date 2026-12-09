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
promo:{
 enabled:true,            // false = hides BOTH the top banner and the popup
 banner:true,bannerText:"Exclusive offers: message us on WhatsApp for your special discount.",
 popup:true,showOnce:"session", // "session" (once per visit) | "forever" (once per device) | "always"
 expires:"",              // optional last day, e.g. "2027-01-31". Leave "" for no expiry
 eyebrow:"Exclusive Offers",
 headline:"Exclusive Offers from AGNIVEDA.FARMS",
 body:"Connect with us on WhatsApp to receive your special discount.",
 cta:"Get Offer on WhatsApp",
 waMessage:"Hello AGNIVEDA.FARMS Team,\n\nI would like to know about your current offers and coupon codes.\n\nPlease share the details.\n\nThank you.",
 bg:"img04.jpg"}
};
