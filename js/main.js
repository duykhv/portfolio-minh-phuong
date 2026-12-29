const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],TINH=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),em=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,ra=t=>1-(1-t)**3;

/* ---- màn mở đầu: từng ô bay xuống thành một tập hồ sơ, chạy theo độ cuộn ---- */
const dau=$('#dau'),san=$('.san'),dem=$('.dem'),bay=$('.bay'),hop=$('.hop'),tay=$('.tay'),O=$$('.o'),H=$$('.ho'),chao=$$('.chao');let D=1,vh=1,vw=1,G=[],px=0,py=0,qx=0,qy=0;
function do1(){vw=innerWidth;vh=san.offsetHeight;D=dau.offsetHeight-vh;const T=$('.tu');
  G=O.map((e,i)=>{const n=$('.nhan',H[i]),w=e.offsetWidth,h=e.offsetHeight,x=e.offsetLeft+w/2,y=e.offsetTop+h/2;return{dx:n.offsetLeft+n.offsetWidth/2-x,dy:T.offsetTop+H[i].offsetTop+n.offsetHeight/2-y,s:Math.min(.9,n.offsetHeight*1.5/h)}});
  /* đầu ngón tay chạm đúng nút gửi */
  const g=$('#gui'),k=$('img',tay);if(k){let x=0,y=0,q=g;while(q&&q!==hop){x+=q.offsetLeft;y+=q.offsetTop;q=q.offsetParent}
    x+=hop.offsetLeft-hop.offsetWidth/2+g.offsetWidth/2;y+=hop.offsetTop-hop.offsetHeight/2+g.offsetHeight*.62;/* đủ dài để cổ tay luôn chạm mép dưới màn hình */const w=Math.max(Math.min(vw*.25,vh*.52),(vh-y+30)/1.6);tay.style.width=w+'px';tay.style.left=x-w*NGON[0]+'px';tay.style.top=y-w*NGON[1]+'px'}
  ve()}
const NGON=[.157,.012];
function ve(){const p=kep(scrollY/D);if(scrollY>D+vh)return;
  const a=em(kep(p/.4));hop.style.transform=`translate(-50%,-50%) translate3d(${-qx*6}px,${-a*vh*.5}px,0) scale(${1-a*.35})`;hop.style.opacity=1-kep((p-.12)/.26);hop.style.visibility=p>.4?'hidden':'';
  tay.style.transform=`translate3d(${-qx*10}px,${ra(kep(p/.3))*vh*1.05-qy*4}px,0)`;
  dem.style.opacity=1-kep((p-.36)/.32);dem.style.visibility=p>.7?'hidden':'';
  O.forEach((e,i)=>{const g=G[i],t=em(kep((p-.1-i*.022)/.46)),k=(i%3+1)*7*(1-t),w=Math.sin(t*Math.PI),q=t*6.283+i*.785;/* cuốn thành vòng xoáy trước khi rơi vào tủ */
    e.style.transform=`translate3d(${g.dx*t+qx*k+Math.cos(q)*w*vw*.13}px,${g.dy*t+qy*k+Math.sin(q)*w*vh*.17}px,0) scale(${1+(g.s-1)*t}) perspective(700px) rotateY(${t*360+qx*k*.9}deg) rotateX(${-qy*k*.8}deg) rotate(${w*(i%2?-16:16)}deg)`;e.style.opacity=1-kep((t-.82)/.18);e.style.visibility=t>=1?'hidden':''});
  H.forEach((e,i)=>{const t=ra(kep((p-.34-i*.028)/.36));e.style.transform=`translate3d(0,${(1-t)*vh*1.02}px,0)`;e.style.visibility=t>0?'visible':''});
  $('.bui').classList.toggle('hien',p>.85);
  chao.forEach((e,i)=>{const t=kep((p-.6-i*.06)/.2);e.style.opacity=t;e.style.transform=`translateY(${(1-t)*-18}px)`})}
/* các ô lệch nhẹ theo con trỏ */
let dc=0;const truot=()=>{qx+=(px-qx)*.09;qy+=(py-qy)*.09;ve();if(Math.abs(px-qx)+Math.abs(py-qy)>.004&&scrollY<D)requestAnimationFrame(truot);else dc=0};
if(!TINH&&matchMedia('(hover:hover)').matches)san.addEventListener('pointermove',e=>{px=e.clientX/vw*2-1;py=e.clientY/vh*2-1;if(!dc&&scrollY<D*.6){dc=1;requestAnimationFrame(truot)}});
let lan=0;function cuon(y,ms){const id=++lan;if(TINH)return scrollTo(0,y);const a=scrollY,t0=performance.now();const b=t=>{if(id!==lan)return;const k=kep((t-t0)/ms);scrollTo(0,a+(y-a)*em(k));k<1&&requestAnimationFrame(b)};requestAnimationFrame(b)}
for(const s of['wheel','touchstart','keydown'])addEventListener(s,()=>lan++,{passive:true});
/* bụi sao */
const sao=$('#sao'),SV='<svg viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></svg>';
function no(x,y,n,mau,r=260,roi=60){if(TINH||sao.childElementCount>90)return;for(let i=0;i<n;i++){sao.insertAdjacentHTML('beforeend',SV);const e=sao.lastElementChild,a=Math.random()*6.283,d=r*(.35+Math.random()*.75),k=.4+Math.random()*1.3;e.style.left=x+'px';e.style.top=y+'px';e.style.fill=mau[i%mau.length];
  e.animate([{transform:'scale(0)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(${k}) rotate(160deg)`,offset:.55,easing:'ease-in'},{transform:`translate(${Math.cos(a)*d*1.12}px,${Math.sin(a)*d+roi}px) scale(0) rotate(320deg)`}],{duration:900+Math.random()*700,easing:'cubic-bezier(.1,.8,.3,1)'}).finished.then(()=>e.remove())}}
function song(x,y){if(TINH)return;for(let i=0;i<3;i++){const b=document.createElement('b');b.style.left=x+'px';b.style.top=y+'px';sao.append(b);b.animate([{transform:'scale(.2)',opacity:1},{transform:`scale(${Math.max(vw,vh)/70})`,opacity:0}],{duration:1500,delay:i*170,easing:'cubic-bezier(.1,.6,.4,1)',fill:'both'}).finished.then(()=>b.remove())}}
const giua=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},SANG=['#fff','#9ff6ff','#ffd08a','#ff9fc4'];
$('#gui').onclick=()=>{const[x,y]=giua($('#gui'));song(x,y);no(x,y,34,SANG,Math.min(vw,vh)*.6);cuon(D,2600)};
/* vệt sao theo con trỏ ở trang đầu, và khi lướt qua từng tập */
let vet=0;if(!TINH&&matchMedia('(hover:hover)').matches){san.addEventListener('pointermove',e=>{const t=performance.now();if(t-vet>45&&scrollY<D*.4){vet=t;no(e.clientX,e.clientY,1,[SANG[Math.random()*4|0]],46,34)}});
  H.forEach((h,i)=>h.addEventListener('pointerenter',e=>no(e.clientX,e.clientY,9,['#fff',getComputedStyle(h).getPropertyValue('--c')],130)))}

/* ---- chồng hồ sơ: tập sau trượt lên che tập trước ---- */
const chong=$('#chong'),TEP=$$('.tep'),NV=$$('#hang a:not(.ve)'),hang=$('#hang');let Y=[],hg=54,cu=-1,mung=false;
function do2(){hg=hang.offsetHeight;let y=chong.offsetTop;Y=TEP.map(e=>{const h=e.offsetHeight,k=y;e.style.top=Math.min(hg,innerHeight-h)+'px';y+=h;return k-hg});theo()}
function theo(){const s=scrollY,hien=s>Y[0]-innerHeight*.12;hang.classList.toggle('hien',hien);let k=0;Y.forEach((y,i)=>{if(s>=y-innerHeight*.35)k=i;if(hien&&s>=y-innerHeight*.5)TEP[i].classList.add('vao');else if(s<y-innerHeight*.98)TEP[i].classList.remove('vao')});
  if(k!==cu){cu=k;NV.forEach((a,i)=>{a.classList.toggle('dang',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
  const kt=hien&&k===7&&s>=Y[7]-innerHeight*.2;if(kt&&!mung)setTimeout(()=>{no(vw*.25,vh*.4,22,['#fff','#5463d6','#f7b0d0','#82cf88'],vh*.5,120);no(vw*.78,vh*.35,22,['#fff','#86cdf0','#f79a78','#ffe98f'],vh*.5,120)},500);mung=kt}
const toi=i=>{lan++;scrollTo(0,Math.ceil(Y[i]))};
/* mở một tập: tấm bìa cùng màu kéo phủ màn hình rồi nhường chỗ cho hồ sơ bên trong */
const man=$('#man');let ban=0;
function mo1(i,tu){if(TINH)return toi(i);if(ban)return;ban=1;const c=getComputedStyle(NV[i]).backgroundColor;man.style.background=c;man.style.visibility='visible';const ng=$('.ngoi',man).animate([{transform:'scale(.1) rotate(-160deg)'},{transform:'scale(1.15) rotate(0)'}],{duration:760,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'forwards'});no(vw/2,vh*.5,26,['#fff',c,'#ffe98f'],Math.min(vw,vh)*.62);
  const a=man.animate([{transform:`translateY(${tu}px)`},{transform:`translateY(${hg}px)`}],{duration:460,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
  a.finished.then(()=>{toi(i);theo();requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=man.animate([{opacity:1},{opacity:0}],{duration:340,fill:'forwards'});b.finished.then(()=>{a.cancel();ng.cancel();b.cancel();man.style.visibility='';ban=0})}))})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();if(a.hash==='#tu')return cuon(D,700);const i=TEP.findIndex(t=>'#'+t.id===a.hash);
  if(i===cu&&hang.classList.contains('hien'))return cuon(Math.ceil(Y[i]),400);mo1(i,a.classList.contains('ho')?$('.than',a).getBoundingClientRect().top:innerHeight);history.replaceState(null,'',a.hash)});
/* dùng phím Tab: luôn đưa tập đang có tiêu điểm lên trên */
chong.addEventListener('focusin',e=>{const i=TEP.indexOf(e.target.closest('.tep'));if(i>=0&&i!==cu&&e.target.matches(':focus-visible'))toi(i)});
$('.tu').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&Math.abs(scrollY-D)>4)scrollTo(0,D)});

/* thẻ tên: chạm vào thì đung đưa */
$('.the-treo').addEventListener('click',e=>TINH||e.currentTarget.animate([0,9,-7,5,-3,1.5,0].map(d=>({transform:`rotate(${d}deg)`})),{duration:2200,easing:'ease-in-out'})||0);

/* ---- đọc bài ngay trên trang ---- */
const BC=[null, [8, "Bài 1. Quản lý tệp và thư mục", 1812], [10, "Bài 2. Tìm và đánh giá nguồn học thuật", 1812], [9, "Bài 3. Viết prompt hiệu quả", 1812], [7, "Bài 4. Công cụ hợp tác trực tuyến", 1981], [8, "Bài 5. Sáng tạo nội dung với AI", 1812], [5, "Bài 6. Dùng AI có trách nhiệm", 1978]];
const doc=$('#doc'),kh=$('.cuon-trang',doc),CO=[.6,.8,1,1.25,1.5,2],zb=$$('[data-co]',doc);let m=2,cho=0;
const demTrang=()=>{cho=0;const g=kh.getBoundingClientRect(),y=g.top+g.height*.4,T=[...kh.children];let n=1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<=y)n=i+1});$('.thanh b',doc).textContent=kh.scrollTop+kh.clientHeight>=kh.scrollHeight-4?T.length:n};
kh.addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(demTrang))},{passive:true});
const phong=c=>{const c0=CO[m];m=kep(c,0,CO.length-1);const y=kh.scrollTop+kh.clientHeight/2;kh.style.setProperty('--co',CO[m]);kh.scrollTop=y*CO[m]/c0-kh.clientHeight/2;kh.scrollLeft=(kh.scrollWidth-kh.clientWidth)/2;zb[0].disabled=!m;zb[1].disabled=m===CO.length-1};
zb.forEach(b=>b.onclick=()=>phong(m+ +b.dataset.co));
function mo(k,tr=1){const[n,t,h]=BC[k];$('h2',doc).textContent=t;$('.thanh span',doc).textContent=n;$('.nut-thanh a',doc).href=`assets/pdf/bai-${k}.pdf`;
  kh.replaceChildren(...Array.from({length:n},(_,i)=>{const e=new Image(1400,h);e.loading=Math.abs(i+1-tr)<2?'eager':'lazy';e.alt=`${t}, trang ${i+1}`;e.src=`assets/trang/b${k}-${i+1}.webp`;return e}));
  doc.showModal();document.documentElement.style.overflow='hidden';phong(2);kh.scrollTop=tr>1?kh.children[tr-1].offsetTop-kh.offsetTop-10:0;kh.focus({preventScroll:true});demTrang()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');b&&mo(+b.dataset.doc,+b.dataset.trang||1)});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>{document.documentElement.style.overflow='';kh.replaceChildren()});

let oc=0;addEventListener('scroll',()=>{oc||(oc=requestAnimationFrame(()=>{oc=0;ve();theo()}))},{passive:true});
const doLai=()=>{do1();do2()};let hen=0;new ResizeObserver(()=>{clearTimeout(hen);hen=setTimeout(doLai,80)}).observe(chong);addEventListener('resize',doLai);doLai();document.fonts.ready.then(()=>{doLai();const i=TEP.findIndex(t=>'#'+t.id===location.hash);i>=0&&toi(i)});
