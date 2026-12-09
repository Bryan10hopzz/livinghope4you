var P={home:['home','overview','slides','vision','mission','values','help'],mission:['ptabs','mission','help'],vision:['ptabs','vision','help'],values:['ptabs','values','help'],about:['about'],activities:['activities'],gallery:['gallery'],contact:['contact']};
function show(){var k=(location.hash||'').slice(1);if(!P[k])k='home';
var vis=P[k];for(var p in P)P[p].forEach(function(id){document.getElementById(id).classList.toggle('off',vis.indexOf(id)<0)});document.querySelectorAll('#ptabs .tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+k)});
document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+k&&!a.classList.contains('cta'))});
window.scrollTo(0,0);atTopAt=Date.now();acc=0}
window.addEventListener('hashchange',show);show();
var bg=document.getElementById('bg'),lk=document.getElementById('links'),sc=document.getElementById('sc');
function tg(o){lk.classList.toggle('open',o);sc.classList.toggle('show',o);bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')}
bg.addEventListener('click',function(){tg(!lk.classList.contains('open'))});
sc.addEventListener('click',function(){tg(false)});
lk.addEventListener('click',function(e){if(e.target.closest('a'))tg(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});
var atTopAt,acc,lastW=0,ty=null;
var PREV={mission:'home',vision:'mission',values:'vision',about:'home',activities:'about',gallery:'activities',contact:'gallery'};
function cur(){var k=(location.hash||'').slice(1);return P[k]?k:'home'}
function back(){if(lk.classList.contains('open')||document.getElementById('lb').classList.contains('open'))return;var p=PREV[cur()];if(p){acc=0;location.hash='#'+p}}
window.addEventListener('scroll',function(){if(window.scrollY>2)atTopAt=0;else if(!atTopAt)atTopAt=Date.now()},{passive:true});
window.addEventListener('wheel',function(e){if(e.deltaY>=0||window.scrollY>2||!atTopAt||Date.now()-atTopAt<700){if(e.deltaY>0)acc=0;return}var n=Date.now();if(n-lastW>500)acc=0;lastW=n;acc+=e.deltaY;if(acc<-160)back()},{passive:true});
window.addEventListener('touchstart',function(e){ty=window.scrollY<=2?e.touches[0].clientY:null},{passive:true});
window.addEventListener('touchmove',function(e){if(ty===null||!atTopAt||Date.now()-atTopAt<700)return;if(e.touches[0].clientY-ty>110){ty=null;back()}},{passive:true});
(function(){var ns=document.querySelectorAll('.nums strong[data-n]');
ns.forEach(function(s){s.textContent='0'});
function run(s){var to=+s.dataset.n,t0=null,d=1800;cancelAnimationFrame(s._r);function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);s.textContent=Math.round(to*e);if(k<1)s._r=requestAnimationFrame(f)}s._r=requestAnimationFrame(f)}
if(!('IntersectionObserver' in window)){ns.forEach(function(s){s.textContent=s.dataset.n});return}
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);o.unobserve(e.target)}})},{threshold:.6});
ns.forEach(function(s){o.observe(s)});
})();
var tl=document.querySelector('.tl'),tlr=0;
function tlu(){tlr=0;if(!tl)return;var r=tl.getBoundingClientRect();if(!r.height)return;var p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height));tl.style.setProperty('--p',p);[].forEach.call(tl.children,function(li){li.classList.toggle('lit',p>0&&li.offsetTop<=p*r.height)})}
function tlq(){if(!tlr)tlr=requestAnimationFrame(tlu)}
window.addEventListener('scroll',tlq,{passive:true});window.addEventListener('resize',tlq);window.addEventListener('hashchange',function(){setTimeout(tlu,60)});tlu();
function up(){var r=matchMedia('(prefers-reduced-motion:reduce)').matches;try{window.scrollTo({top:0,behavior:r?'auto':'smooth'})}catch(e){window.scrollTo(0,0)}}
document.querySelectorAll('.totop').forEach(function(b){b.addEventListener('click',up)});
(function(){var c=document.getElementById('bgdots');if(!c)return;var x=c.getContext('2d'),w,h,d=[],dpr=Math.min(window.devicePixelRatio||1,2);
function rz(){w=window.innerWidth;h=window.innerHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(Math.min(110,w*h/14000));d=[];for(var i=0;i<n;i++)d.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.5,vy:-(Math.random()*.3+.06),vx:(Math.random()-.5)*.18,p:Math.random()*6.28,s:Math.random()*.025+.006,c:Math.random()<.25?'167,139,250':'255,255,255'})}
function step(mv){x.clearRect(0,0,w,h);d.forEach(function(o){if(mv){o.x+=o.vx;o.y+=o.vy;o.p+=o.s;if(o.y<-5){o.y=h+5;o.x=Math.random()*w}if(o.x<-5)o.x=w+5;if(o.x>w+5)o.x=-5}var a=.35+.55*Math.abs(Math.sin(o.p));x.beginPath();x.fillStyle='rgba('+o.c+','+a+')';x.arc(o.x,o.y,o.r,0,6.283);x.fill()})}
function loop(){step(true);requestAnimationFrame(loop)}
rz();window.addEventListener('resize',function(){rz();if(still)step(false)});
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(still)step(false);else loop();
})();
(function(){var hb=document.querySelector('.herobg'),src=[].map.call(document.querySelectorAll('#sls img'),function(i){return i.src});if(!hb||!src.length)return;
src.forEach(function(s,k){var i=document.createElement('i');i.style.backgroundImage='url("'+s+'")';i.style.setProperty('--u','url("'+s+'")');if(!k)i.className='on';hb.appendChild(i)});
var k=0;setInterval(function(){var L=hb.children;L[k].classList.remove('on');k=(k+1)%L.length;L[k].classList.add('on')},5000)})();
(function(){var im=[].slice.call(document.querySelectorAll('.pg img')),lb=document.getElementById('lb'),li=lb.querySelector('img'),k=0,x0=null;
function sh(i){k=(i+im.length)%im.length;li.src=im[k].src;li.alt=im[k].alt}
function cl(){lb.classList.remove('open')}
im.forEach(function(m,i){m.parentNode.addEventListener('click',function(){sh(i);lb.classList.add('open')})});
lb.querySelector('.lbx').onclick=cl;
lb.querySelector('.lbp').onclick=function(e){e.stopPropagation();sh(k-1)};
lb.querySelector('.lbn').onclick=function(e){e.stopPropagation();sh(k+1)};
lb.addEventListener('click',function(e){if(e.target===lb)cl()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')cl();if(e.key==='ArrowLeft')sh(k-1);if(e.key==='ArrowRight')sh(k+1)});
lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)sh(k+(d<0?1:-1));x0=null});
})();
(function(){var b=document.getElementById('hb');if(!b)return;var C=['#ff4d6d','#ff758f','#f43f5e','#ec4899','#a78bfa','#f2a93b','#ffffff'];
b.addEventListener('click',function(){var r=b.getBoundingClientRect(),x=r.left+r.width/2-10,y=r.top+r.height/2-10;
for(var i=0;i<14;i++){var h=document.createElement('span');h.className='fh';h.textContent='♥';var s=h.style;
s.setProperty('--x',x+'px');s.setProperty('--y',y+'px');s.setProperty('--dx',(Math.random()*160-80)+'px');s.setProperty('--up',(140+Math.random()*200)+'px');s.setProperty('--s',(0.8+Math.random()*0.9).toFixed(2));s.setProperty('--r',(Math.random()*50-25)+'deg');s.setProperty('--t',(1.5+Math.random()).toFixed(2)+'s');s.setProperty('--d',(Math.random()*0.35).toFixed(2)+'s');s.fontSize=(14+Math.random()*16)+'px';s.color=C[Math.floor(Math.random()*C.length)];
h.addEventListener('animationend',function(){this.remove()});document.body.appendChild(h)}
b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')})})();
(function(){var g=document.querySelector('.pg img[alt^="Children holding"]'),v=document.getElementById('vxp');if(g&&v)v.style.backgroundImage='url("'+g.src+'")'})();
(function(){var w=document.getElementById('wd'),L=['friend','dear','brother','sister','neighbour','guest','partner'],k=0;
setInterval(function(){w.classList.add('out');setTimeout(function(){k=(k+1)%L.length;w.textContent=L[k];w.classList.remove('out')},300)},2000)})();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
var SEL='.hero h1,.hero .sub,.hero .btns,.dash,.slider,.head,.intro,.vision,.vx,.mis .c,.areas .c,.vals div,.closing,.split,.invite,.gal figure,.pg button,.contact>div,.contact form,.sign,.band,footer';
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add('in');setTimeout(function(){e.target.style.transitionDelay='0s'},1300)}
 else if(e.boundingClientRect.width===0){e.target.classList.remove('in');e.target.style.transitionDelay=e.target.dataset.d}
})},{threshold:.1});
document.querySelectorAll(SEL).forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.dataset.d=Math.min(i,6)*0.08+'s';el.style.transitionDelay=el.dataset.d;el.classList.add('rv');io.observe(el)})}
document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();
  var m=document.getElementById('msg'),n=document.getElementById('n').value;
  var body='Name: '+n+'\nPhone: '+document.getElementById('e').value+'\n\n'+document.getElementById('m').value;
  var wa='https://wa.me/919944831037?text='+encodeURIComponent(body);
  m.textContent='Thank you, '+n+'. Opening WhatsApp… ';
  var a=document.createElement('a');a.href=wa;a.target='_blank';a.rel='noopener';a.textContent='If it did not open, tap here to send on WhatsApp.';m.appendChild(a);
  window.open(wa,'_blank','noopener');
  this.reset();
});
(function(){var s=document.getElementById('sls'),n=s.children.length,i=0,t,d=document.getElementById('dots');
function go(x){i=(x+n)%n;s.style.transform='translateX(-'+i*100+'%)';[].forEach.call(d.children,function(b,k){b.classList.toggle('on',k===i)})}
function rs(){clearInterval(t);t=setInterval(function(){go(i+1)},5000)}
for(var k=0;k<n;k++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Photo '+(k+1));(function(k){b.onclick=function(){go(k);rs()}})(k);d.appendChild(b)}
document.querySelector('.sprev').onclick=function(){go(i-1);rs()};
document.querySelector('.snext').onclick=function(){go(i+1);rs()};
var sl=document.getElementById('sl'),x0=null;
sl.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
sl.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));rs()}x0=null});

go(0);rs();
})();
