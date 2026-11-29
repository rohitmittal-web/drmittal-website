(function(){
document.documentElement.classList.add('js');
var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav'),toast=document.getElementById('toast'),tt;
function closeNav(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menu';}
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';});
nav.addEventListener('click',function(e){if(e.target.tagName==='A')closeNav();});
function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},3200);}
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-copy]');
  if(c){var v=c.getAttribute('data-copy');try{navigator.clipboard.writeText(v).then(function(){say('Address copied');},function(){say('Select the address and copy it');});}catch(err){say('Select the address and copy it');}}
});
var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();