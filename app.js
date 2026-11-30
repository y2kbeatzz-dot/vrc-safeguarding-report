const settings=window.SITE_SETTINGS||{};
document.querySelectorAll("[data-setting]").forEach(el=>{
 const value=settings[el.dataset.setting];
 if(typeof value==="string")el.textContent=value;
});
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
