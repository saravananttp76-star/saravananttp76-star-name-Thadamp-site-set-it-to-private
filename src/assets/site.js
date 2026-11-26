(function(){
var WA='919962088288';
var h=document.querySelector('header');
if(h)addEventListener('scroll',function(){h.classList.toggle('scrolled',scrollY>8)},{passive:true});
var mb=document.querySelector('.menu'),mn=document.getElementById('mnav');
if(mb&&mn)mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';});
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});els.forEach(function(el){io.observe(el)});}
else els.forEach(function(el){el.classList.add('in')});
document.querySelectorAll('.yr').forEach(function(n){n.textContent=new Date().getFullYear()});
document.querySelectorAll('form.f').forEach(function(f){
  f.querySelectorAll('input,select,textarea').forEach(function(i){i.addEventListener('blur',function(){i.classList.add('touched')})});
  f.addEventListener('submit',function(ev){
    ev.preventDefault();var err=f.querySelector('.err');
    f.querySelectorAll('input,select,textarea').forEach(function(i){i.classList.add('touched')});
    if(!f.checkValidity()){err.textContent='Please fill in the highlighted fields.';var bad=f.querySelector(':invalid');if(bad)bad.focus();return;}
    err.textContent='';var lines=[f.getAttribute('data-title')];
    f.querySelectorAll('[data-label]').forEach(function(i){var v=i.type==='checkbox'?(i.checked?'Yes':'No'):(i.value||'').trim();if(v)lines.push(i.getAttribute('data-label')+': '+v);});
    var d=document.getElementById(f.getAttribute('data-done'));
    d.querySelector('a.send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
    f.style.display='none';d.classList.add('show');d.setAttribute('tabindex','-1');d.focus();
    window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'form_ready',form:f.getAttribute('data-title')});
  });
});
var b=document.getElementById('sound');
if(b){var ctx;
  var bell=function(t,fq,v){var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();o.type='sine';o2.type='triangle';o.frequency.value=fq;o2.frequency.value=fq*2;g2.gain.value=.16;o2.connect(g2);g2.connect(g);o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+1.5);o.start(t);o2.start(t);o.stop(t+1.6);o2.stop(t+1.6);};
  b.addEventListener('click',function(){
    try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();}catch(e){}
    var n=b.querySelectorAll('.n b'),fr=[392,523.25,659.25];
    [0,1,2].forEach(function(k){if(ctx)bell(ctx.currentTime+k*.32,fr[k],k===2?.3:.24);setTimeout(function(){n[k].classList.add('on');setTimeout(function(){n[k].classList.remove('on')},360)},k*320);});
  });
}
})();
