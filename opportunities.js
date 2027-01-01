const sectors=[
["Construction","construction","Infrastructure, contractors, materials and development partnerships.","global"],
["Real Estate","real-estate","Residential, commercial property, land and development.","global"],
["Stock Market","stock-market","Market information and future licensed financial services.","global"],
["Capital","capital","Business funding profiles and capital-partner connections.","global"],
["Minerals","minerals","Mining, mineral supply, equipment and technical services.","global"],
["Energy","energy","Renewable energy, oil and gas, and power infrastructure.","global"],
["Global Trade","global-trade","Import, export, suppliers, buyers and trade services.","global"],
["Agro","agro","Agricultural land, produce, equipment and agribusiness.","global"],
["AI Project Investment","ai-project-investment","Artificial intelligence, robotics and emerging technology.","global"],
["Logistics","logistics","Freight, shipping, warehousing and supply chains.","global"],
["Franchise & Business Partners","franchise-business-partners","Franchises, distribution, licensing and joint ventures.","global"]
];
const search=document.getElementById("search"),region=document.getElementById("region"),category=document.getElementById("category"),grid=document.getElementById("directoryGrid"),count=document.getElementById("resultCount");
sectors.forEach(s=>{const o=document.createElement("option");o.value=s[1];o.textContent=s[0];category.append(o);});
function render(){const q=search.value.trim().toLowerCase();const selected=category.value;const r=region.value;const items=sectors.filter(s=>(!q||(s[0]+" "+s[2]).toLowerCase().includes(q))&&(selected==="all"||s[1]===selected)&&(r==="all"||r==="global"));count.textContent=items.length+" sectors";grid.replaceChildren();if(!items.length){const empty=document.createElement("p");empty.className="empty-state";empty.textContent="No sectors match these filters. Try another search.";grid.append(empty);return;}items.forEach(s=>{const card=document.createElement("article");card.className="directory-card";const tag=document.createElement("span");tag.className="tag";tag.textContent="Sector";const h=document.createElement("h3");h.textContent=s[0];const p=document.createElement("p");p.textContent=s[2];const a=document.createElement("a");a.href="sector.html?sector="+encodeURIComponent(s[1]);a.textContent="Explore sector →";card.append(tag,h,p,a);grid.append(card);});}
[search,region,category].forEach(el=>el.addEventListener("input",render));document.getElementById("reset").addEventListener("click",()=>{search.value="";region.value="all";category.value="all";render();});document.getElementById("year").textContent=new Date().getFullYear();const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});render();