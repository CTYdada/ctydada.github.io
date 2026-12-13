const $ = selector => document.querySelector(selector);
const data = portfolio;
const pad = n => String(n).padStart(2, "0");
const time = n => pad(Math.floor(n/60))+":"+pad(n%60);
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
function add(parent,tag,label,className) {
  const el=document.createElement(tag);
  if(label) el.textContent=label;
  if(className) el.className=className;
  parent.append(el);
  return el;
}
if(data.name) {
  $("#brand").textContent=data.name;
  document.title=data.name+" · AI 漫剧导演作品集";
}
$("#lead").textContent=data.lead;
$("#bio").textContent=data.bio;

$("#copyright").textContent="© 2026  "+$("#brand").textContent+"  /  AI VIDEO PORTFOLIO";

const dialog=$("dialog"), video=$("video");
const findFilm=id=>data.films.find(f=>f.id===id);
const pilot=findFilm("pilot");
$("#length").textContent=pilot.duration;
function play(film,start=0) {
  if(typeof dialog.showModal!=="function"){
    location.href=film.file+(start?"#t="+start:"");
    return;
  }
  $("#film-title").textContent=film.title;
  $("#type").textContent=film.type;
  $("#summary").textContent=film.text;
  $("#facts").replaceChildren();
  for(const [key,value] of film.facts||[]) {
    const fact=add($("#facts"),"div");
    add(fact,"strong",value);
    add(fact,"small",key);
  }
  $("#source").hidden=!film.source;
  if(film.source) {
    $("#source").href=film.source;
    $("#source").textContent=(film.linkTitle||"查看项目资料")+" ↗";
  } else $("#source").removeAttribute("href");
  $("#backup").textContent="直接打开视频 ↗";
  $("#backup").href=film.file+(start?"#t="+start:"");
  $("#backup").hidden=true;

  video.poster=film.cover;
  video.src=film.file;
  if(start) video.currentTime=start;
  video.onerror=()=>{$("#backup").hidden=false};
  dialog.showModal();
  video.play().catch(()=>{if(dialog.open) $("#backup").hidden=false});
}
$("#watch-pilot").onclick=()=>play(pilot);
$("#original").onclick=()=>play(pilot,137);
$("#reference").onclick=()=>play(data.reference);
$("#dismiss").onclick=()=>dialog.close();
dialog.onclick=event=>{
  if(event.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom) dialog.close();
};
dialog.onclose=()=>{
  video.pause();
  video.onerror=null;
  video.removeAttribute("src");
  video.load();
};

const slides=data.slides;
const mobileSource=$(".cover source");
const mobilePoster=mobileSource.srcset;
let active=0;
$("#count").textContent=pad(slides.length);
slides.forEach((s,i)=>{
  const b=add($("#ticks"),"button");
  b.setAttribute("aria-label","切换至"+s.title);
  b.onclick=()=>setSlide(i);
});
function setSlide(i){
  active=(i+slides.length)%slides.length;
  const s=slides[active],poster=$("#poster");
  if(active===0) mobileSource.srcset=mobilePoster;
  poster.src=s.src;
  if(active!==0) mobileSource.removeAttribute("srcset");
  poster.alt=s.alt;
  poster.style.setProperty("--y",s.y);
  poster.style.setProperty("--mobile",s.mobile);
  $("#shot").textContent="镜头 "+pad(active+1)+"　/　"+s.title;
  $("#scene").setAttribute("aria-label","播放"+findFilm(s.film).title);
  $("#number").textContent=pad(active+1);
  Array.from($("#ticks").children).forEach((b,k)=>b.setAttribute("aria-pressed",k===active));
}
setSlide(0);
$(".forward").onclick=()=>setSlide(active+1);
$(".prev").onclick=()=>setSlide(active-1);
$("#scene").onclick=()=>play(findFilm(slides[active].film));
let swipe;
$(".hero").addEventListener("touchstart",e=>swipe=e.touches[0],{passive:true});
$(".hero").addEventListener("touchend",e=>{
  if(!swipe)return;
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
  if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)*.55)setSlide(active-Math.sign(dx));
  swipe=null;
},{passive:true});

data.films.forEach(f=>{
  const card=add($("#films"),"button",null,"film");
  const imgBox=add(card,"span",null,"thumbnail");
  const img=add(imgBox,"img");
  img.loading="lazy";
  img.decoding="async";
  img.src=f.cover;
  img.alt="";
  add(imgBox,"span",null,"circle").innerHTML=icon("play");
  add(imgBox,"span",f.duration,"duration");
  add(card,"strong",f.title).insertAdjacentHTML("beforeend",icon("up"));
  add(card,"small",f.type);
  add(card,"span",f.metrics,"metrics");
  card.onclick=()=>play(f);
});

const {film,title,shots}=data.breakdown;
$("#question").textContent=title;
function selectShot(i){
  const [start,label,_,src]=shots[i];
  $("#still img").src=src;
  $("#still img").alt=label;
  $("#still").setAttribute("aria-label","从 "+time(start)+" 播放"+findFilm(film).title);
  $("#still").onclick=()=>play(findFilm(film),start);
  Array.from($("#chapters").children).forEach((row,k)=>{
    row.querySelector("button").setAttribute("aria-expanded",k===i);
    row.querySelector("p").hidden=k!==i;
    row.classList.toggle("open",k===i);
  });
}
shots.forEach(([start,label,desc],i)=>{
  const row=add($("#chapters"),"div");
  const b=add(row,"button");
  add(b,"span",time(start));
  add(b,"b",label);
  b.insertAdjacentHTML("beforeend",icon("play"));
  b.onclick=()=>{selectShot(i);play(findFilm(film),start)};
  add(row,"p",desc);
});
selectShot(2);
data.credits.forEach(([title,detail])=>{
  const row=add($("#credits"),"div");
  add(row,"b",title); add(row,"span",detail);
});
const links=$("#links");
if(data.email) add(links,"a",data.email+" ↗").href="mailto:"+data.email;
if(data.wechat){
  const button=add(links,"button","微信  "+data.wechat+"  ·  复制");
  button.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(data.wechat);
      button.textContent="微信  "+data.wechat+"  ·  已复制";
    } catch { window.prompt("复制微信号",data.wechat) }
  };
}
if(data.resume) add(links,"a","查看简历 ↗").href=data.resume;
if(!data.email&&!data.wechat) add(links,"p","欢迎通过投递简历中的联系方式与我交流。");
