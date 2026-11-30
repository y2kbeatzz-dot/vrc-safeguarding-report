// Interface behavior. General wording is in site-settings.js.
const settings=window.SITE_SETTINGS||{};
for(const el of document.querySelectorAll("[data-setting]")){
 const value=settings[el.dataset.setting];
 if(typeof value==="string") el.textContent=value;
}
if(settings.siteTitle)document.title=settings.siteTitle;
if(/^#[0-9a-f]{6}$/i.test(settings.accentColor||""))document.documentElement.style.setProperty("--accent",settings.accentColor);
const toggle=document.querySelector(".menu-toggle");
const menu=document.querySelector(".links");
toggle.addEventListener("click",()=>{
 const open=menu.classList.toggle("open");
 toggle.setAttribute("aria-expanded",String(open));
});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
 menu.classList.remove("open");
 toggle.setAttribute("aria-expanded","false");
}));
const search=document.querySelector("#archive-search");
const filters=[...document.querySelectorAll(".filter")];
const cards=[...document.querySelectorAll("#archive-grid .card")];
let category="all";
function filterArchive(){
 const query=search.value.trim().toLowerCase();
 let count=0;
 for(const card of cards){
  const match=(category==="all"||card.dataset.category===category)&&card.textContent.toLowerCase().includes(query);
  card.hidden=!match;
  if(match)count++;
 }
 document.querySelector("#result-count").textContent=count+" resource"+(count===1?"":"s");
 document.querySelector("#empty").hidden=count!==0;
}
filters.forEach(button=>button.addEventListener("click",()=>{
 category=button.dataset.category;
 filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
 filterArchive();
}));
search.addEventListener("input",filterArchive);
filterArchive();
