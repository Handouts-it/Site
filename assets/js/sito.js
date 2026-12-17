(function(){
var root=document.documentElement;
function label(b){b.textContent=root.getAttribute('data-theme')==='dark'?b.getAttribute('data-light'):b.getAttribute('data-dark');}
var btn=document.getElementById('tema');
if(btn){label(btn);btn.addEventListener('click',function(){
var n=root.getAttribute('data-theme')==='dark'?'light':'dark';
root.setAttribute('data-theme',n);
try{localStorage.setItem('handouts-tema',n);}catch(e){}
label(btn);});}
var box=document.getElementById('stelle');
if(box){var seed=31;function r(){seed=(seed*16807)%2147483647;return seed/2147483647;}
for(var i=0;i<70;i++){var s=document.createElement('span');s.className='star';
var z=(1+r()*2.2).toFixed(1)+'px';
s.style.cssText='left:'+(r()*100).toFixed(1)+'%;top:'+(r()*100).toFixed(1)+'%;width:'+z+';height:'+z+';animation-delay:'+(r()*4).toFixed(1)+'s';
box.appendChild(s);}}
})();
