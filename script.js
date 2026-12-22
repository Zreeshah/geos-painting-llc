/* Shared script: one file for all 5 pages. Elements that live on another page
   resolve to a no-op stand-in instead of null, so a missing element can't
   stop the rest of the script (header, reveals, counters) from running. */
var __el0 = new Proxy(function(){}, {
  get: function(t, k){
    if (k === Symbol.toPrimitive) { return function(){ return ""; }; }
    return __el0;
  },
  set: function(){ return true; },
  apply: function(){ return __el0; }
});

(function(){
  "use strict";
  var header=(document.getElementById('siteHeader')||__el0);
  var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>10);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var burger=(document.getElementById('burger')||__el0),nav=(document.getElementById('mobileNav')||__el0);
  burger.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    nav.classList.remove('open');burger.setAttribute('aria-expanded','false');
  });});

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  var counters=document.querySelectorAll('[data-count]');
  var cio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      cio.unobserve(e.target);
      var el=e.target,target=parseFloat(el.getAttribute('data-count')),
          dec=parseInt(el.getAttribute('data-decimals')||'0',10);
      if(reduce){el.textContent=target.toFixed(dec);return;}
      var start=null,dur=1400;
      var step=function(ts){
        if(!start)start=ts;
        var p=Math.min((ts-start)/dur,1),ease=1-Math.pow(1-p,3);
        el.textContent=(target*ease).toFixed(dec);
        if(p<1)requestAnimationFrame(step);else el.textContent=target.toFixed(dec);
      };
      requestAnimationFrame(step);
    });
  },{threshold:.6});
  counters.forEach(function(el){cio.observe(el);});

  document.querySelectorAll('.svc').forEach(function(card){
    card.addEventListener('mousemove',function(ev){
      var r=card.getBoundingClientRect();
      card.style.setProperty('--mx',((ev.clientX-r.left)/r.width*100)+'%');
      card.style.setProperty('--my',((ev.clientY-r.top)/r.height*100)+'%');
    });
  });

  var form=(document.getElementById('estimateForm')||__el0),ok=(document.getElementById('formOk')||__el0);
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var name=(document.getElementById('fName')||__el0),phone=(document.getElementById('fPhone')||__el0);
    if(!name.value.trim()){name.focus();name.style.borderColor='#C2450F';return;}
    if(!phone.value.trim()){phone.focus();phone.style.borderColor='#C2450F';return;}
    form.style.display='none';ok.style.display='block';ok.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
  });
})();
