"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const whatsapp = "https://wa.me/963997641148?text=";
const icons = {
  heart: "M20.8 4.7a5.6 5.6 0 0 0-7.9 0l-.9 1-.9-1a5.6 5.6 0 0 0-7.9 7.9L12 21l8.8-8.4a5.6 5.6 0 0 0 0-7.9Z",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5.4 5.8 5.4 14.2 0 20-5.4-5.8-5.4-14.2 0-20Z",
  search: "M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0Zm-2.2 5.3L21.5 21.5",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13",
  menu: "M2 5h20M2 12h20M2 19h20",
  down: "m6 9 6 6 6-6", close: "M5 5l14 14M19 5 5 19",
  sort: "M8 20V4L4 8M8 4l4 4M16 4v16l-4-4m4 4 4-4",
  Filters: "M3 5 20 3l1 16-17 2zM7 8l.6 9M10 7.5l.6 9m2.4-9.4.6 9m2.4-9.4.6 9",
  Suspension: "M12 2v3M6 5h12M7 9l10-2M7 13l10-2M7 17l10-2M6 19h12m-6 0v3",
  Engine: "M6 8h3l2-3h5l2 3v2h2l2-2v10l-2-2h-2v3h-8l-3-3H5V8ZM2 9v7m0-4h3m5-10h7m-4 0v3",
  Cooling: "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10.5 8 9 7 5M17 19l-1-4 4.5-1.5M7 19l1-4-4.5-1.5M17 5l-1 4 4.5 1.5",
  Brakes: "M21.5 12A9.5 9.5 0 1 1 12 2.5a9.5 9.5 0 0 1 9.5 9.5ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 6h.1M6 12h.1M12 18h.1M18 12h.1M15 3l-1 4q2 1 3 3l4-1",
  Body: "M3 11l2-6q.4-1 2-1h10q1.6 0 2 1l2 6M2 13l1-2h18l1 2v5H2zm1 5v2h3v-2m12 0v2h3v-2M5 14h2m10 0h2M2 9h1m18 0h1"
};
function icon(key) {
  const shape = key === "whatsapp"
    ? '<path d="M21.8 11.6a9.7 9.7 0 0 1-14.4 8.6L2 21.7l1.5-5.3A9.7 9.7 0 1 1 21.8 11.6Z"/><path fill="currentColor" stroke="none" d="M7.5 6.7q1.25-.8 1.8.4l1.1 2.5q.2.5-.9 1.5-.3.4.2 1a8 8 0 0 0 3.2 2.7q.6.3 1-.2l1-1.2q.3-.4.8-.1l2.4 1.2q.4.2.2 1a3.1 3.1 0 0 1-3.5 2q-4.3-.9-7.4-5.2-2.5-3.6.1-5.6Z"/>'
    : '<path d="' + icons[key] + '"/>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shape + '</svg>';
}
$$("[data-icon]").forEach(node => node.innerHTML = icon(node.dataset.icon));
const labels = {
  home:["Home","الرئيسية"], catalog:["Parts Catalog","كتالوج القطع"], how:["How to Order","طريقة الطلب"],
  brand:["H&H Auto Parts","H&H لقطع السيارات"], marques:["Land Rover & Jaguar","لاند روفر وجاكوار"],
  spares:["Spare Parts","قطع غيار"], popular:["Popular","الأكثر بحثاً"], search:["Search","بحث"],
  input:["Search by part name or number","ابحث باسم القطعة أو رقمها"], clear:["Clear search","مسح البحث"],
  featured:["Featured","مختارات"], az:["Name A–Z","الاسم أ–ي"], za:["Name Z–A","الاسم ي–أ"],
  number:["Part number","رقم القطعة"], sort:["Sort parts","ترتيب القطع"], grid:["Grid view","عرض شبكي"],list:["List view","عرض القائمة"],
  all:["All Parts","كل القطع"], Suspension:["Suspension","التعليق"], Filters:["Filters","الفلاتر"],
  Engine:["Engine","المحرك"], Cooling:["Cooling","التبريد"], Brakes:["Brakes","الفرامل"], Body:["Body","الهيكل"],
  shock:["Shock Absorbers","ممتصات الصدمات"],air:["Air Filters","فلاتر الهواء"],brake:["Brake Sensors","حساسات الفرامل"],
  saved:["Saved Parts","القطع المحفوظة"],save:["Save part","حفظ القطعة"],remove:["Remove from saved","إزالة من المحفوظات"],
  menu:["Menu","القائمة"],close:["Close","إغلاق"],more:["Show more parts","عرض المزيد من القطع"],
  need:["Need help finding a part?","تحتاج مساعدة في إيجاد القطعة؟"],
  send:["Send us your vehicle model, year and a photo of the part on WhatsApp.","أرسل لنا طراز سيارتك وسنة الصنع وصورة القطعة عبر واتساب."],
  independent:["Independent parts supplier. Photos are for reference. Confirm fitment before ordering.","مورّد مستقل لقطع الغيار. الصور للتوضيح. تأكد من توافق القطعة مع سيارتك قبل الطلب."],
  wa:["WhatsApp","واتساب"],order:["Order on WhatsApp","اطلب عبر واتساب"],short:["WhatsApp","واتساب"],
  noParts:["No matching parts","لا توجد قطع مطابقة"],tryAgain:["Check the part number or try a different category.","تحقّق من رقم القطعة أو جرّب فئة أخرى."],
  browse:["Browse all parts","تصفّح كل القطع"], noSaved:["Tap the heart on a part to save it here.","اضغط على رمز القلب على القطعة لحفظها هنا."],
  multi:["Ask about saved parts","استفسر عن القطع المحفوظة"],ask:["Contact us on WhatsApp","تواصل معنا عبر واتساب"],
  unavailable:["Photo unavailable","الصورة غير متوفرة"],
  beltReference:["Steering rack belt shown for reference","صورة توضيحية لسير علبة التوجيه"],
  replacement:["Replacement shown","صورة البديل"],
  conflict:["Land Rover lists LR143422 as the complete steering gear. Please send a photo of the label to confirm which part you need.","تدرج لاند روفر الرقم LR143422 لعلبة التوجيه الكاملة. أرسل صورة الملصق لتأكيد القطعة المطلوبة."],
  supplier:["Supplier photo for reference.","صورة من المورّد للتوضيح."],
  confirm:["Send your vehicle model and year on WhatsApp to confirm fitment and availability.","أرسل طراز سيارتك وسنة الصنع عبر واتساب للتأكد من توافق القطعة وتوفّرها."],
  step1:["Find your part by name or number. Check the reference against your old part.","ابحث عن القطعة باسمها أو رقمها، ثم قارن الرقم مع قطعتك القديمة."],
  step2:["Choose Order on WhatsApp. The message includes the part name and number.","اختر «اطلب عبر واتساب». ستجد اسم القطعة ورقمها في الرسالة."],
  step3:["Add your vehicle model and year, then send the message. Confirm the details directly with H&H Auto Parts.","أضف طراز سيارتك وسنة الصنع ثم أرسل الرسالة وأكّد تفاصيل الطلب مباشرةً مع H&H لقطع السيارات."],
  general:["Hello H&H Auto Parts, I need help finding a spare part for my vehicle.","مرحباً H&H لقطع السيارات، أحتاج مساعدة في العثور على قطعة غيار لسيارتي."],
  message:["Hello H&H Auto Parts, I’d like to order the following. Please confirm availability and fitment.","مرحباً H&H لقطع السيارات، أود طلب ما يلي. يرجى تأكيد التوفّر والتوافق مع سيارتي."]
};
const aliases = {
  shock:"shock absorbers damper suspension مساعد مساعدين ممتصات الصدمات صدمات",air:"air filters engine فلاتر هواء مصفاية",
  cabin:"pollen filter ac مكيف مقصورة تكييف",brake:"brake sensors pad wear فرامل حساسات فحمات بريك",
  tank:"coolant reservoir radiator علبة ماء ردياتير قربة",belt:"belts serpentine قشاط سيور",fuel:"بنزين مازوت ديزل مصفاة",oil:"زيت مصفاية",
  thermo:"ثرموستات حرارة بلف",pan:"gearbox كرتير كارتير",spring:"air suspension بالون منفاخ",
  seal:"oil leak صوفة",gasket:"camshaft جوان",pcv:"breather",spark:"بواجي بوجي",cap:"غطاء",gear:"قفل مسنن",chamber:"expansion"
};
const parts = groups.flatMap(([type,en,ar,category,codes]) =>
  codes.split(" ").map(code => ({type,en,ar,category,code})));
const initial = ["RPD501110","LR161843","LR020367","LR133455","LR064185","SEM500070","LR032135","LR072610","LR044853","LR056138","LR065238","LR133579"];
const byCode = code => parts.find(p => p.code === code);
const featured = [...initial.map(byCode).filter(Boolean),...parts.filter(p => !initial.includes(p.code))];
const query = $("#query"), modal = $("#modal"), products = $("#products");
// Keep the original storage namespace so existing visitors retain their saved parts and language.
const get = key => {try {return localStorage.getItem("hasson."+key)} catch {return null}};
const set = (key,value) => {try {localStorage.setItem("hasson."+key,value)} catch {}};
const saved = new Set((get("saved")||"").split(",").filter(byCode));
let ar = get("language")==="ar", category = "all", limit = 12, kind = "";
const t = key => labels[key][ar?1:0];
const nameOf = part => part[ar?"ar":"en"];
const waLink = (items=[]) => whatsapp + encodeURIComponent(items.length
  ? t("message")+"\n"+items.map(p=>nameOf(p)+" ("+p.code+")").join("\n")
  : t("general"));
const link = (items,label) => '<a href="'+waLink(items)+'" target="_blank" rel="noopener noreferrer" class="wa">'+icon("whatsapp")+t(label)+'</a>';
function normalize(value) {
  return value.toLowerCase().replace(/[أإآ]/g,"ا").replace(/[ة]/g,"ه").replace(/[ً-ْـ]/g,"")
    .replace(/[٠-٩]/g,n=>n.charCodeAt(0)-1632).replace(/[-_./\s]+/g," ").trim();
}
function matches(p) {
  if(category!=="all" && p.category!==category) return false;
  if(kind) return p.type===kind;
  const q = normalize(query.value);
  const number = normalize(p.code+(p.code==="RNB501580"?" RNB501250":""));
  const text = normalize([p.en,p.ar,aliases[p.type],...labels[p.category],number].join(" "));
  return number.includes(q.replaceAll(" ","")) || q.split(" ").every(word=>text.includes(word));
}
function photoNote(p) {
  if(p.code==="LR143422") return `<span class="replacement">${t("beltReference")}</span>`;
  const code = replacements[p.code];
  return code ? `<span class="replacement">${t("replacement")} <bdi dir="ltr">${code}</bdi></span>` : "";
}
function photo(p) {
  return `<span class="photo" data-photo="${p.code}">
    <span class="photo-status">${icon(p.category)}<span>${t("unavailable")}</span></span>
  </span>`;
}
// Reuse a working source when the same part is rendered again or opened in a dialog.
const workingPhotos = new Map();
function loadPhotos(root) {
  root.querySelectorAll("[data-photo]").forEach(frame=>{
    const code = frame.dataset.photo;
    if(!photos[code]) return;
    const sources = [...new Set([workingPhotos.get(code), photos[code], ...(backupPhotos[code] || [])].filter(Boolean))];
    let index = 0;
    const img = new Image();
    img.alt = code==="LR143422" ? t("beltReference") : nameOf(byCode(code))+" "+(replacements[code] || code);
    img.referrerPolicy = "no-referrer";
    img.loading = root===products ? "lazy" : "eager";
    img.decoding = "async";
    const failed = ()=>{
      if(!frame.isConnected) return;
      if(workingPhotos.get(code) === sources[index]) workingPhotos.delete(code);
      if(++index < sources.length){
        img.src = sources[index];
        return;
      }
      img.remove();
      frame.classList.remove("loading","ready");
      frame.parentElement?.querySelectorAll(".reference, .replacement").forEach(note=>note.hidden=true);
    };
    img.onerror = failed;
    img.onload = ()=>{
      if(img.naturalWidth<64 || img.naturalHeight<64) return failed();
      workingPhotos.set(code,sources[index]);
      frame.classList.remove("loading");
      frame.classList.add("ready");
    };
    frame.classList.add("loading");
    frame.append(img);
    img.src = sources[index];
  });
}
function card(p,compact=false) {
  const has = saved.has(p.code);
  return `<article class="${compact?"saved-row":"card"}">
    <button class="detail" data-part="${p.code}">${photo(p)}
      <span class="info"><span class="name">${nameOf(p)}</span><bdi class="code" dir="ltr">${p.code}</bdi>${photoNote(p)}</span>
    </button>
    <button class="favorite" data-save="${p.code}" aria-pressed="${has}" aria-label="${t(has?"remove":"save")} ${p.code}">${icon("heart")}</button>
    ${compact?"":`<a class="order" href="${waLink([p])}" target="_blank" rel="noopener noreferrer" aria-label="${t("order")} ${p.code}">${icon("whatsapp")}<span>${t("order")}</span><span class="short">${t("short")}</span></a>`}
  </article>`;
}
function updateSaved(){
  $("#saved span").textContent=saved.size;
  $("#saved span").hidden=!saved.size;
  $("#saved").setAttribute("aria-label",t("saved")+" ("+saved.size+")");
  $$("[data-save]").forEach(el=>{
    const has=saved.has(el.dataset.save);
    el.setAttribute("aria-pressed",has);
    el.setAttribute("aria-label",t(has?"remove":"save")+" "+el.dataset.save);
  });
}
function render() {
  const list=featured.filter(matches);
  const sort=$("#sort").value;
  if(sort==="code") list.sort((a,b)=>a.code.localeCompare(b.code));
  if(sort==="az"||sort==="za") list.sort((a,b)=>(sort==="az"?1:-1)*nameOf(a).localeCompare(nameOf(b),ar?"ar":"en"));
  $(".count").textContent=list.length+(ar?" قطعة":list.length===1?" part":" parts");
  $$(".clear, #term").forEach(el=>el.hidden=!query.value.trim());
  $("#term>span").textContent="“"+query.value.trim()+"”";
  $$("[data-category]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.category===category));
  $("#more").hidden=list.length<=limit;
  products.innerHTML=list.length?list.slice(0,limit).map(p=>card(p)).join(""):
    `<div class="empty"><h3>${t("noParts")}</h3><p>${t("tryAgain")}</p><button data-browse>${t("browse")}</button></div>`;
  loadPhotos(products);
  updateSaved();
}
function translate(){
  const html=document.documentElement;
  html.lang=ar?"ar":"en";
  html.dir=ar?"rtl":"ltr";
  $(".brand").setAttribute("aria-label",t("brand"));
  document.title=t("brand")+" | "+(ar?t("spares")+" "+t("marques"):t("marques")+" "+t("spares"));
  $$("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));
  $$(".contact").forEach(a=>a.href=waLink());
  $(".actions .wa span").textContent=t("wa");
  $(".actions .wa").setAttribute("aria-label",t("ask"));
  const language=$("#language span");
  language.textContent=ar?"English":"العربية";
  language.lang=ar?"en":"ar";
  query.placeholder=t("input");
  query.setAttribute("aria-label",t("input"));
  for (const id of ["menu","sort","close"]) $("#"+id).setAttribute("aria-label",t(id));
  $(".clear").setAttribute("aria-label",t("clear"));
  $$("[data-view]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.view)));
  $$("[data-type]").forEach(el=>el.textContent=t(el.dataset.type));
  if(kind) query.value=t(kind);
  $("#filters").innerHTML=["all","Suspension","Filters","Engine","Cooling","Brakes","Body"]
    .map(c=>`<button data-category="${c}">${icon(c==="all"?"grid":c)}${t(c)}</button>`).join("");
  render();
}
function show(dialog,code) {
  const content=$("#content");
  if(dialog==="help") {
    content.innerHTML=`<h2 id="modal-title">${t("how")}</h2><ol>${[1,2,3].map(n=>"<li>"+t("step"+n)+"</li>").join("")}</ol>${link([],"ask")}`;
  } else if(dialog==="saved") {
    const chosen=[...saved].map(byCode);
    content.innerHTML=`<h2 id="modal-title">${t("saved")}</h2>`+(chosen.length?
      chosen.map(p=>card(p,true)).join("")+link(chosen,"multi"):
      `<p>${t("noSaved")}</p><button class="browse" data-browse>${t("browse")}</button>`);
  } else {
    const p=byCode(code);
    content.innerHTML=`${photo(p)}<h2 id="modal-title">${nameOf(p)}</h2>
      <span class="code">${t("number")} <bdi dir="ltr">${code}</bdi></span>${photoNote(p)}
      <p class="${code==="LR143422"?"conflict":"reference"}">${t(code==="LR143422"?"conflict":"supplier")}</p><p>${t("confirm")}</p>${link([p],"order")}`;
  }
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  loadPhotos(content);
}
function scrollCatalog(){
  $("#catalog").scrollIntoView({block:"start"});
}
function resetSearch(){
  query.value=""; kind=""; limit=12; render();
}
function menu(open){
  $("#nav").classList.toggle("open",open);
  $("#menu").setAttribute("aria-expanded",open);
  $("#menu i").innerHTML=icon(open?"close":"menu");
}
$("#language").onclick=()=>{ar=!ar;set("language",ar?"ar":"en");translate()};
$("#menu").onclick=()=>menu(!$("#nav").classList.contains("open"));
document.addEventListener("keydown",event=>{if(event.key==="Escape") menu(false)});
document.addEventListener("click",event=>{
  if(!event.target.closest("#menu")) menu(false);
  const btn=event.target.closest("button");
  if(!btn) return;
  const data=btn.dataset;
  if(data.dialog) show(data.dialog);
  if(data.part) show("part",data.part);
  if(data.save){
    if(saved.has(data.save)) saved.delete(data.save); else saved.add(data.save);
    set("saved",[...saved].join(","));
    updateSaved();
    if(modal.open) show("saved");
  }
  if(data.type){
    category="all"; kind=data.type; query.value=t(kind); limit=12;
    render(); scrollCatalog();
  }
  if(data.category){
    category=data.category; limit=12;
    btn.scrollIntoView({inline:"nearest",block:"nearest"});
    render();
  }
  if(data.view){
    const mode=data.view;
    products.classList.toggle("list",mode==="list");
    $$("[data-view]").forEach(el=>el.setAttribute("aria-pressed",el===btn));
  }
  if(btn.hasAttribute("data-browse")){
    modal.close(); category="all";resetSearch();scrollCatalog();
  }
});
$("#search").onsubmit=e=>{e.preventDefault();category="all";limit=12;query.blur();render();scrollCatalog()};
query.oninput=()=>{kind="";category="all";limit=12;render()};
query.onkeydown=e=>{if(e.key==="Escape") resetSearch()};
$(".clear").onclick=()=>{resetSearch();query.focus()};
$("#reset").onclick=resetSearch;
$("#sort").onchange=()=>{limit=12;render()};
$("#more").onclick=()=>{limit+=12;render()};
$("#close").onclick=()=>modal.close();
modal.onclick=e=>{
  if(e.target!==modal) return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
};
function activeNav(){
  const atCatalog=$("#catalog").getBoundingClientRect().top<=100;
  $$("#nav a").forEach(a=>a.classList.toggle("active",a.hash===(atCatalog?"#catalog":"#top")));
}
window.addEventListener("scroll",activeNav,{passive:true});
translate();
activeNav();
