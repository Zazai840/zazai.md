document.documentElement.classList.add("js");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem("loth-"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("loth-"+k,JSON.stringify(v))}catch{}}};
const gbp=n=>"£"+n.toFixed(2);
// Sample data, shared by every page. Every item is shown with a Sample tag.
const EVENTS=[
 {id:"e1",title:"Harbour Lights Concert",when:"Sat 13 Mar, 7.30pm",price:12.5},
 {id:"e2",title:"The Herring Girls: a talk",when:"Fri 19 Mar, 2pm",price:6},
 {id:"e3",title:"Lowestoft Comedy Night",when:"Sat 27 Mar, 8pm",price:15},
 {id:"e4",title:"Family Film Matinee",when:"Sun 4 Apr, 11am",price:4.5}];
const DRAFT={id:"e5",title:"Spring Brass Band Evening",when:"Sat 17 Apr, 7pm",price:10};
const events=()=>{const s=store.get("staff",{published:false,removed:[]});return [...EVENTS,...(s.published?[DRAFT]:[])].filter(e=>!s.removed.includes(e.id))};
const ROOMS=[{id:"r1",name:"Main Hall",cap:200,rate:60},{id:"r2",name:"Council Chamber",cap:40,rate:35},{id:"r3",name:"Meeting Room",cap:12,rate:15},{id:"r4",name:"Hot desk",cap:1,rate:4}];
const CATERING=8.5;
const tag='<span class="tag">Sample</span>';
function evHtml(e,link){return `<li class="card"><h3>${e.title}</h3><p>${e.when} · ${gbp(e.price)} ${tag}</p>${link?`<a href="whats-on.html">Book tickets</a>`:""}</li>`}
// menu
const mb=$(".menu-btn");
if(mb)mb.addEventListener("click",()=>{const m=$("#menu"),o=m.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
// forms: errors list at top and message by each field, done on its own page
function validate(form,rules){
 $$(".err,.err-sum",form).forEach(n=>n.remove());
 const bad=[];
 for(const [name,msg,test] of rules){const f=form.elements[name];const ok=test?test(f.value):f.value.trim();f.removeAttribute("aria-invalid");
  if(!ok){bad.push([f,msg]);f.setAttribute("aria-invalid","true");const p=document.createElement("p");p.className="err";p.id=name+"-err";p.textContent=msg;f.setAttribute("aria-describedby",p.id);f.after(p)}}
 if(bad.length){const s=document.createElement("div");s.className="err-sum";s.tabIndex=-1;s.setAttribute("role","alert");
  s.innerHTML="<p>Please fix these before you continue:</p><ul>"+bad.map(([f,m])=>`<li><a href="#${f.id}">${m}</a></li>`).join("")+"</ul>";
  form.prepend(s);s.focus()}
 return !bad.length}
const EMAIL=v=>/^\S+@\S+\.\S+$/.test(v);
const EMSG="Enter your email address, like name@example.com";
function finish(form,title,lines){
 store.set("done",{title,lines,reminder:form.elements.reminder?.checked||false});location.href="done.html"}
const page=document.body.dataset.page;
if(page==="home")$("#next").innerHTML=events().slice(0,3).map(e=>evHtml(e,false)).join("");
if(page==="whats-on"){
 const list=$("#events");
 list.innerHTML=events().map(e=>`<li class="card event"><h3>${e.title}</h3><p>${e.when} · ${gbp(e.price)} ${tag}</p><label for="q-${e.id}">Tickets</label><input type="number" id="q-${e.id}" min="0" max="10" value="0" data-id="${e.id}" inputmode="numeric"></li>`).join("");
 const upd=()=>{let t=0;$$("input[data-id]",list).forEach(i=>t+=(+i.value||0)*events().find(e=>e.id===i.dataset.id).price);$("#total").textContent=gbp(t)};
 list.addEventListener("input",upd);upd();
 $("#form").addEventListener("submit",ev=>{ev.preventDefault();const f=ev.target;
  const n=$$("input[data-id]",list).map(i=>[events().find(e=>e.id===i.dataset.id),+i.value||0]).filter(x=>x[1]>0);
  const ok=validate(f,[["name","Enter your name",null],["email",EMSG,EMAIL]]);
  if(ok&&!n.length){const t=document.createElement("p");t.className="err";t.textContent="Choose at least one ticket";list.after(t);return}
  if(ok)finish(f,"Your tickets are confirmed.",n.map(([e,q])=>`${q} × ${e.title}, ${e.when}`).concat("Total "+$("#total").textContent))})}
if(page==="hire"){
 const f=$("#form"),upd=()=>{const r=ROOMS.find(r=>r.id===f.room.value),h=+f.hours.value||0;$("#total").textContent=gbp(r.rate*h+(f.catering.checked?CATERING*(+f.guests.value||0):0))};
 f.addEventListener("input",upd);upd();
 f.addEventListener("submit",ev=>{ev.preventDefault();
  if(validate(f,[["name","Enter your name",null],["email",EMSG,EMAIL],["date","Choose a date",null]])){const r=ROOMS.find(r=>r.id===f.room.value);
   finish(f,"Your hire request is ready for payment.",[`${r.name}, ${f.date.value}, ${f.hours.value} hours`,f.catering.checked?`Catering for ${f.guests.value} guests`:"No catering","Total "+$("#total").textContent])}})}
if(page==="involve"){const f=$("#form");f.addEventListener("submit",ev=>{ev.preventDefault();
 if(validate(f,[["name","Enter your name",null],["email",EMSG,EMAIL]]))finish(f,"Thank you. Your message is sent.",[`Interested in: ${f.role.value}`])})}
if(page==="done"){const d=store.get("done");$("#title").textContent=d?d.title:"Nothing to show yet";
 $("#lines").innerHTML=d?d.lines.map(l=>`<li>${l}</li>`).join("")+(d.reminder?"<li>Reminder: we will email you before the day.</li>":""):"<li>Make a booking first.</li>"}
if(page==="visit"){}
if(page==="heritage"){const L=$("#list"),M=$("#map"),b=$$(".switch button");b.forEach(x=>x.addEventListener("click",()=>{b.forEach(y=>y.setAttribute("aria-pressed",y===x));const m=x.dataset.v==="map";M.classList.toggle("hidden",!m);L.classList.toggle("hidden",m)}))}
if(page==="archive"){
 const RECS=[["Herring drifters in the harbour","1925","Boats landing the morning catch."],["Town Hall steps","1938","Crowds gather for a royal visit."],["Beach huts on the north shore","1954","Summer on the sand."],["The old fish market","1961","Auction day before dawn."],["High Street at Christmas","1972","Lights over the shop fronts."],["Lifeboat launch","1949","Volunteers push out into a grey sea."]];
 const f=$("#form"),out=$("#out");
 f.addEventListener("submit",ev=>{ev.preventDefault();const q=f.q.value.trim().toLowerCase();
  out.innerHTML='<div class="skel" aria-hidden="true"><div></div><div></div><div></div></div><p class="muted" role="status">Searching</p>';
  setTimeout(()=>{const hits=RECS.filter(r=>!q||q.split(/\s+/).every(w=>(r.join(" ")).toLowerCase().includes(w)));
   out.innerHTML=hits.length?`<ul class="cards">${hits.map(r=>`<li class="card"><svg class="draw" viewBox="0 0 200 100" aria-hidden="true"><path d="M10 80h180M30 80V45l30-20 30 20v35M110 80V55h40v25M120 55V40"/></svg><h3>${r[0]}</h3><p>${r[1]} · ${r[2]} ${tag}</p></li>`).join("")}</ul>`:`<p role="status">We hold no records matching '${f.q.value.trim().replace(/[<>&]/g,"")}'. Try fewer words, or browse by decade.</p>`},700)})}
if(page==="staff"){
 const s=store.get("staff",{published:false,removed:[]}),draw=()=>{
  $("#state").textContent=s.published?"Published":"Draft: Spring Brass Band Evening is not yet on What's on";
  $("#pub").classList.toggle("hidden",s.published);
  $("#live").innerHTML=events().map(e=>`<li class="card row"><span><strong>${e.title}</strong><br>${e.when} · ${gbp(e.price)} ${tag}</span><button class="btn quiet" data-rm="${e.id}">Remove</button></li>`).join("");
  $("#confirm").classList.add("hidden")};
 draw();
 $("#pub").addEventListener("click",()=>{s.published=true;store.set("staff",s);draw();$("#state").focus()});
 let target;
 $("#live").addEventListener("click",ev=>{const id=ev.target.dataset.rm;if(!id)return;target=id;const c=$("#confirm");c.classList.remove("hidden");$("#cq").textContent=`Remove "${events().find(e=>e.id===id).title}"?`;$("#keep").focus()});
 $("#keep").addEventListener("click",()=>{$("#confirm").classList.add("hidden")});
 $("#go").addEventListener("click",()=>{s.removed.push(target);store.set("staff",s);draw();$("#state").focus()})}
