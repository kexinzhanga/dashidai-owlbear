(()=>{var P={standard:"普通",segments:"分段",slim:"细线",blade:"剑锋",jewels:"晶格",hearts:"心格"};var ke={...P,boss:"Boss"};var L="rodeo.dashidai.dice.v1";var H={gold:["鎏金","#ffd178"],ember:["绯红","#ff725a"],ice:["霜蓝","#88dbff"],lilac:["幽紫","#d4a1ff"]},$=[3,5,7],b="BOSS DEFEATED";function k(t,e){if(!t)return[];let n=Array.from(t),r=i=>i.codePointAt(0)>255?1:i===" "?.35:.62,s=n.reduce((i,a)=>i+r(a),0),c=[];for(let i=Math.ceil(s/e);i>1;i--){let a=0,o=0,l=-1;for(;o<n.length&&a+r(n[o])/2<=s/i;)n[o]===" "&&a>s/i*.7&&(l=o),a+=r(n[o++]);l>0&&n[o]!==" "&&/[a-z0-9]/i.test(n[o-1]+n[o])&&(o=l+1);let f=n.splice(0,o);c.push(f.join("").trim()),s-=f.reduce((m,p)=>m+r(p),0)}return[...c,n.join("").trim()].filter(Boolean)}function w(t){let e=k(t.title||b,16),n=k(t.subtitle,20);return{title:e,subtitle:n,extra:64*(e.length-1)+44*Math.max(0,n.length-1)}}function v(t){let e=(n,r)=>{if(typeof n!="string"||n.length>r)throw Error("横幅文字过长或格式不正确");return n.replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g," ").trim()};if(typeof t?.tone!="string"||!Object.hasOwn(H,t.tone)||!$.includes(t.seconds))throw Error("请选择横幅颜色和时长");return{title:e(t.title,32),subtitle:e(t.subtitle,56),tone:t.tone,seconds:t.seconds}}var D={gold:["#fff8ce","#ffd676","#bd7823","#894113","#ffbd42"],ember:["#fff0d6","#ff9970","#db3924","#801020","#ff4926"],ice:["#f2ffff","#a4e5ff","#5294d1","#174883","#5ad9ff"],lilac:["#fff4ff","#e6baff","#ab6fe4","#5d2b86","#ce75ff"]},J=`
 <path fill="none" stroke="url(#bnWire)" stroke-width="1.3" d="M35 64H409Q447 64 468 51T520 42Q538 44 551 56M80 69H423Q465 69 489 54T537 54M148 59H389Q433 59 457 43Q491 21 526 33M392 60Q411 52 432 48M528 48Q542 61 558 62"/>
 <path fill="url(#bnWire)" d="M82 64 176 62H298L188 66ZM320 64 358 61 367 64 358 67ZM383 64 401 62 410 64 401 66ZM593 84Q570 66 538 65Q520 64 503 56Q506 63 515 67Q495 64 487 68Q502 70 509 75Q524 83 534 79Q520 78 518 72Q530 76 544 73Q566 69 593 84M550 58Q533 35 500 37Q528 39 538 55Q522 45 505 51Q535 51 550 58M536 60Q519 60 515 55Q517 64 536 60M479 41Q456 56 444 55Q461 52 474 38Z"/>
 <g stroke="url(#bnWire)" stroke-width="1.4" fill="none">
 <path d="M584 77Q530 49 544 23Q550 13 557 21Q560 28 554 29Q549 29 551 25M561 63Q518 21 469 33Q457 36 459 44Q462 50 469 45M551 60Q525 66 496 47Q480 37 478 49Q477 55 485 54Q488 53 486 50"/>
 <path d="M297 64 310 58 323 64 310 70ZM252 64 260 60 268 64 260 68Z"/>
 </g>
 <path fill="url(#bnMetal)" d="M302 64 310 62 318 64 310 66ZM446 51Q438 52 430 58L416 55Q431 55 446 51M475 43Q488 32 503 32Q485 25 475 43M518 33Q535 33 548 54Q546 42 540 34Q533 42 518 33Z"/>
`,q=`
 <path fill="url(#bnBottom)" d="M79 232H400L495 230 542 233 496 234 449 233H79ZM454 238Q507 238 524 243Q544 250 565 241Q551 245 533 240Q513 235 454 238M542 232Q565 233 577 242L592 251 577 246Q559 233 542 236Z"/>
 <path fill="none" stroke="url(#bnBottom)" stroke-width="1.2" d="M210 237H437L449 232 462 237H478M350 227H455L466 232 478 227H532Q561 227 577 238Q589 245 589 234Q588 228 582 231M388 232 401 227 414 232 401 237Z"/>
 <path fill="url(#bnBottom)" d="M384 232 401 230 418 232 401 234ZM535 232 543 228 551 232 543 236ZM562 232 574 229 571 232 574 235Z"/>
`,G=`
 <path fill="url(#bnMetal)" stroke="#1b1110" stroke-width=".85" d="M600 84Q577 75 567 72L549 26 576 50 570 32 589 49 600 15 611 49 630 32 624 50 651 26 633 72Z"/>
 <path fill="#100d10" d="M600 77 573 67 558 39 584 59 579 44 592 57 600 28 608 57 621 44 616 59 642 39 627 67Z"/>
 <path fill="none" stroke="url(#bnMetal)" stroke-width="2" d="M566 57Q588 62 600 73 612 62 634 57M569 65 592 72M608 72 631 65"/>
 <path fill="url(#bnMetal)" d="M600 35 611 62 600 81 589 62ZM600 7 603 14 600 21 597 14ZM542 17 551 22 549 28 544 25ZM658 17 649 22 651 28 656 25Z"/>
 <path fill="var(--bn-ink)" d="M600 45 607 62 600 73 593 62Z"/><path fill="var(--bn-flare)" d="M600 45V73L593 62Z"/>
 <path fill="#ffffe9" d="M600 49 602 59 600 64 597 59Z"/>
`,X=`
 <g id="bnWing">${J}</g><use href="#bnWing" transform="translate(1200) scale(-1 1)"/>
 ${G}
 <g class="bnFoot">
 <g id="bnTail">${q}</g><use href="#bnTail" transform="translate(1200) scale(-1 1)"/>
 <g fill="url(#bnBottom)"><path d="M600 222 612 239 600 271 588 239ZM600 272 603 278 600 286 597 278Z"/>
 <path fill="#1b1215" d="M600 228 608 239 600 259 592 239Z"/><path d="M600 233 604 239 600 252 596 239Z"/></g>
 </g><g class="bnSides"><g id="bnStar" transform="translate(114 150)" fill="url(#bnMetal)">
  <path d="M0-32 4-6 28 0 4 6 0 32-4 6-28 0-4-6Z"/><path fill="#fffde4" d="M0-12 2-2 10 0 2 2 0 12-2 2-10 0-2-2Z"/>
  <path d="M0-19-13 0 0 19 13 0Z" stroke="var(--bn-mid)" fill="none"/>
 </g><use href="#bnStar" transform="translate(972)"/></g>
`;function Y(){return Array.from({length:104},(t,e)=>{let n=65+e*941%1069,r=35+e*71%222,s=.48+e*7%14/6;return'<circle cx="'+n+'" cy="'+r+'" r="'+s+'" opacity="'+(.13+e*23%70/100)+'" style="--drift:'+(-15-e%49)+"px;animation-delay:-"+e*11%41/10+'s"/>'}).join("")}var _=Y(),U=Array.from({length:49},(t,e)=>{let n=600+(e-24)*20,r=25+e*23%24;return'<path d="M'+n+" "+r+" 600 159 "+(n+1+e%7)+" "+r+'Z" opacity="'+(.01+e%5/90)+'"/>'}).join("");function S(t,e){let[n,r,s,c,i]=D[e.tone];t.style.cssText="--bn-high:"+n+";--bn-mid:"+r+";--bn-low:"+s+";--bn-ink:"+c+";--bn-flare:"+i+";--bn-time:"+e.seconds+"s",t.querySelector("svg")||(t.innerHTML=`<svg viewBox="0 0 1200 300" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
  <defs>
   <linearGradient id="bnMetal" x2="0" y2="1"><stop stop-color="var(--bn-mid)"/><stop offset=".19" stop-color="var(--bn-high)"/><stop offset=".47" stop-color="var(--bn-mid)"/><stop offset=".52" stop-color="var(--bn-low)"/><stop offset=".96" stop-color="var(--bn-mid)"/><stop offset="1" stop-color="var(--bn-high)"/></linearGradient>
   <linearGradient id="bnWire"><stop stop-color="var(--bn-mid)" stop-opacity="0"/><stop offset=".46" stop-color="var(--bn-low)"/><stop offset=".85" stop-color="var(--bn-high)"/><stop offset="1" stop-color="var(--bn-low)"/></linearGradient>
   <linearGradient id="bnBottom"><stop stop-color="var(--bn-low)" stop-opacity="0"/><stop offset=".52" stop-color="var(--bn-low)"/><stop offset="1" stop-color="var(--bn-high)"/></linearGradient>
   <linearGradient id="bnFade"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".14" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <mask id="bnMask"><rect width="1200" height="300" fill="url(#bnFade)"/></mask>
   <linearGradient id="bnSmoke" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset=".25" stop-color="#0c090d" stop-opacity=".93"/><stop offset=".5" stop-color="#07060a" stop-opacity=".97"/><stop offset=".79" stop-color="#0b080b" stop-opacity=".94"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
   <radialGradient id="bnFire"><stop stop-color="var(--bn-flare)" stop-opacity=".58"/><stop offset=".32" stop-color="var(--bn-ink)" stop-opacity=".5"/><stop offset="1" stop-color="var(--bn-ink)" stop-opacity="0"/></radialGradient>
   <radialGradient id="bnShine"><stop stop-color="var(--bn-high)"/><stop offset=".23" stop-color="var(--bn-flare)" stop-opacity=".67"/><stop offset="1" stop-color="var(--bn-flare)" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="bnVeil"><g mask="url(#bnMask)" class="bnBackdrop"><rect width="1200" height="300" fill="url(#bnSmoke)"/>
   <ellipse cx="600" cy="65" rx="487" ry="80" fill="url(#bnFire)"/><ellipse cx="600" cy="237" rx="480" ry="57" fill="url(#bnFire)" opacity=".72"/>
   <g fill="var(--bn-flare)">${U}</g>
   <g class="bnSparks" fill="var(--bn-mid)">${_}</g></g>
   <g class="bnOrnaments">${X}</g>
   <g class="bnLight" fill="url(#bnShine)"><ellipse cx="600" cy="81" rx="248" ry="3"/><ellipse cx="600" cy="81" rx="66" ry="10"/><ellipse class="bnFoot" cx="600" cy="230" rx="113" ry="3"/></g>
  </g>
  <g text-anchor="middle" class="bnLetters" font-family="Times New Roman,Songti SC,SimSun,serif">
   <text id="bnTitle" x="600" fill="url(#bnMetal)" stroke="var(--bn-high)" stroke-width=".6" letter-spacing=".075em"/>
   <text id="bnSubtitle" x="600" fill="var(--bn-high)" letter-spacing=".17em"/>
  </g></svg>`);let{title:a,subtitle:o,extra:l}=w(e),f=t.querySelector("svg");f.setAttribute("viewBox","0 0 1200 "+(300+l)),t.style.aspectRatio="1200/"+(300+l),f.querySelector(".bnBackdrop").setAttribute("transform","scale(1 "+(1+l/300)+")"),f.querySelector(".bnSides").setAttribute("transform","translate(0 "+l/2+")"),f.querySelectorAll(".bnFoot").forEach(p=>p.setAttribute("transform","translate(0 "+l+")"));let m=(p,Q,E,h,Z,R)=>{let g=t.querySelector(p);g.replaceChildren(),g.setAttribute("font-size",String(h));let y=Q.map(u=>{let d=document.createElementNS("http://www.w3.org/2000/svg","tspan");return d.setAttribute("x","600"),d.textContent=u,g.append(d),d}),x=Math.min(h,h*E/Math.max(1,...y.map(u=>u.getComputedTextLength())));g.setAttribute("font-size",String(x)),y.forEach((u,d)=>u.setAttribute("y",String(Z+x*.34+d*R)))};m("#bnTitle",a,878,a.length>1?55:e.subtitle?77:88,e.subtitle?135:150,64),m("#bnSubtitle",o,922,o.length>1?36:31,199+64*(a.length-1),44),t.setAttribute("aria-label",[e.title||b,e.subtitle].filter(Boolean).join(" · "))}var A=new URLSearchParams(location.search).get("slot");if(A){let t=document.querySelector("main"),e=new BroadcastChannel(L+":banner:"+A),n=!1,r=()=>{n||(n=!0,e.postMessage("done"),e.close())};e.onmessage=({data:s})=>{if(!t.classList.contains("play"))try{S(t,v(s)),t.classList.add("play"),t.addEventListener("animationend",c=>{c.target===t&&c.animationName==="life"&&r()})}catch{r()}},window.addEventListener("pagehide",r),e.postMessage("ready")}})();
