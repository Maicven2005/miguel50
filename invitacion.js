(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const params=new URLSearchParams(location.search);
  const guest=(params.get("invitado")||"").trim().slice(0,120);
  const message=(params.get("dedicatoria")||"").trim().slice(0,600);
  if(guest){$("entryGuest").textContent=guest;$("guestName").textContent="¡"+guest+"!";}
  if(message)$("dedication").textContent=message;
  const entry=$("entry"), invitation=$("invitation");
  invitation.inert=true;
  document.body.classList.add("entry-active");
  let opened=false, raf=0;
  function open(){
    if(opened)return;
    opened=true;invitation.inert=false;
    document.body.classList.remove("entry-active");
    entry.classList.add("entry-open");
    cancelAnimationFrame(raf);
    window.scrollTo({top:0,behavior:"instant"});
    invitation.focus({preventScroll:true});
    setTimeout(()=>{entry.hidden=true;},motion.matches?0:900);
  }
  $("openInvite").addEventListener("click",open);
  if(location.hash)open();

  const target=Date.parse("2027-01-09T18:00:00-05:00");
  function tick(){
    const remaining=Math.max(0,Math.floor((target-Date.now())/1000));
    const nums=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60];
    ["days","hours","minutes","seconds"].forEach((id,i)=>{$(id).textContent=String(nums[i]).padStart(2,"0");});
    if(!remaining)$("countdownNote").textContent="¡Llegó el gran día!";
    return remaining;
  }
  if(tick()){const timer=setInterval(()=>{if(!tick())clearInterval(timer);},1000);}

  // Perspective effects use lightweight native CSS transforms.
  const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
  document.querySelectorAll("[data-tilt]").forEach(card=>{
    const strength=Number(card.dataset.tilt)||7;
    card.addEventListener("pointermove",e=>{
      if(motion.matches||e.pointerType==="touch")return;
      const r=card.getBoundingClientRect();
      const x=clamp((e.clientX-r.left)/r.width,0,1),y=clamp((e.clientY-r.top)/r.height,0,1);
      card.style.setProperty("--rx",(0.5-y)*strength+"deg");
      card.style.setProperty("--ry",(x-0.5)*strength+"deg");
      card.style.setProperty("--mx",(100*x)+"%");
      card.style.setProperty("--my",(100*y)+"%");
    });
    card.addEventListener("pointerleave",()=>{
      card.style.setProperty("--rx","0deg");card.style.setProperty("--ry",(Number(card.dataset.turn)||0)+"deg");
      card.style.setProperty("--mx","50%");card.style.setProperty("--my","50%");
    });
  });
  const jersey=$("jerseyCard");let jerseyTurn=0;
  function turn(delta){jerseyTurn=clamp(jerseyTurn+delta,-45,45);jersey.dataset.turn=jerseyTurn;jersey.style.setProperty("--ry",jerseyTurn+"deg");}
  $("jerseyLeft").addEventListener("click",()=>turn(-15));
  $("jerseyRight").addEventListener("click",()=>turn(15));
  $("jerseyReset").addEventListener("click",()=>{jerseyTurn=0;turn(0);});
  let jerseyTouch;
  jersey.addEventListener("touchstart",e=>{jerseyTouch=e.changedTouches[0].clientX;},{passive:true});
  jersey.addEventListener("touchend",e=>{if(jerseyTouch==null)return;const d=e.changedTouches[0].clientX-jerseyTouch;if(Math.abs(d)>25)turn(d>0?15:-15);jerseyTouch=null;},{passive:true});

  // A coverflow carousel of all 15 authentic photos; original photo grid is retained.
  const photos=[...document.querySelectorAll("[data-photo]")];
  const dialog=$("lightbox");
  let current=0, coverIndex=0;
  const labels=photos.map(p=>p.querySelector(".photo-label").childNodes[0].textContent.trim());
  const count=photos.length;
  function showPhoto(index){
    current=(index+count)%count;
    const img=photos[current].querySelector("img");
    $("largePhoto").src=img.src;$("largePhoto").alt=img.alt;
    $("lightboxCaption").textContent=labels[current];$("lightboxCount").textContent=(current+1)+" / "+count;
  }
  function openPhoto(index){showPhoto(index);dialog.showModal();}
  photos.forEach((p,i)=>p.addEventListener("click",()=>openPhoto(i)));
  $("closePhoto").onclick=()=>dialog.close();
  $("prevPhoto").onclick=()=>showPhoto(current-1);
  $("nextPhoto").onclick=()=>showPhoto(current+1);
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener("keydown",e=>{if(e.key==="ArrowRight")showPhoto(current+1);if(e.key==="ArrowLeft")showPhoto(current-1);});
  const stage=$("coverflowStage");
  const cards=photos.map((p,i)=>{
    const b=document.createElement("button"), img=p.querySelector("img").cloneNode();
    b.type="button";b.className="cover-card";b.setAttribute("aria-label",labels[i]);img.loading="lazy";
    b.append(img);b.addEventListener("click",()=>{if(i===coverIndex)openPhoto(i);else{coverIndex=i;renderCover();}});stage.append(b);return b;
  });
  function renderCover(){
    const spacing=stage.clientWidth<430?Math.round(stage.clientWidth*.31):stage.clientWidth<700?140:175;
    cards.forEach((card,i)=>{
      let d=(i-coverIndex+count)%count;if(d>count/2)d-=count;
      const abs=Math.abs(d),visible=abs<=2;
      card.style.setProperty("--offset",(d*spacing)+"px");
      card.style.setProperty("--depth",(-abs*75)+"px");
      card.style.setProperty("--rotate",(-Math.sign(d)*34)+"deg");
      card.style.setProperty("--scale",String(1-abs*.09));
      card.style.setProperty("--opacity",visible?String(1-abs*.25):"0");
      card.style.setProperty("--layer",String(10-abs));
      card.style.setProperty("--events",visible?"auto":"none");
      card.tabIndex=d===0?0:-1;
      card.setAttribute("aria-hidden",visible?"false":"true");
    });
    $("coverCaption").textContent=labels[coverIndex];$("coverCount").textContent=(coverIndex+1)+" de "+count+" fotografías";
  }
  function changeCover(d){coverIndex=(coverIndex+d+count)%count;renderCover();}
  $("coverPrev").onclick=()=>changeCover(-1);$("coverNext").onclick=()=>changeCover(1);
  stage.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();changeCover(e.key==="ArrowLeft"?-1:1);cards[coverIndex].focus();}});
  let start=null;
  stage.addEventListener("touchstart",e=>{start=e.changedTouches[0].clientX;},{passive:true});
  stage.addEventListener("touchend",e=>{if(start===null)return;const d=e.changedTouches[0].clientX-start;start=null;if(Math.abs(d)>35)changeCover(d<0?1:-1);},{passive:true});
  window.addEventListener("resize",renderCover);renderCover();

  // Tiny ambient particles run only while the invitation cover is displayed.
  const canvas=$("sparkles");
  if(!motion.matches&&!opened){
    const ctx=canvas.getContext("2d");
    if(ctx){
      let w=0,h=0,dpr=1,points=[];
      function size(){
        dpr=Math.min(devicePixelRatio||1,1.6);w=canvas.clientWidth;h=canvas.clientHeight;
        canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
        points=Array.from({length:Math.min(60,Math.ceil(w*h/11000))},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*1.8,v:.15+Math.random()*.5,a:Math.random()*.65+.2,gold:Math.random()>.5}));
      }
      size();window.addEventListener("resize",()=>{if(!opened)size();});
      function paint(){
        if(opened||motion.matches)return;
        ctx.clearRect(0,0,w,h);
        points.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=h;p.x=Math.random()*w;}ctx.beginPath();ctx.fillStyle=p.gold?"rgba(255,216,140,"+p.a+")":"rgba(130,222,255,"+p.a+")";ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});
        raf=requestAnimationFrame(paint);
      }
      paint();
    }
  }
})();
