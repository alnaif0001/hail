/* Hail only: Hatim's fire on the home page, and the rock face that changes as the land dries */
(function(){'use strict';var d=document;
var sec=d.querySelector('.first'),b=d.querySelector('[data-more]');
if(sec&&b&&d.querySelector('.fireb')){var f=0,t=0;b.addEventListener('click',function(){f=Math.min(6,f+1);sec.style.setProperty('--f',f);clearTimeout(t);t=setTimeout(function down(){f=Math.max(0,f-1);sec.style.setProperty('--f',f);if(f)t=setTimeout(down,2600)},7000)})}
var s=d.getElementById('dry');
if(s){var T=JSON.parse(s.dataset.t),i=d.getElementById('dry-r'),o=d.getElementById('dry-t'),g=[].slice.call(s.querySelectorAll('.face svg'));
 var go=function(){var v=+i.value;s.style.setProperty('--w',v);g.forEach(function(x){x.classList.toggle('on',+x.dataset.k===v)});o.textContent='';var h=d.createElement('b');h.textContent=T[v][0];o.appendChild(h);o.appendChild(d.createElement('br'));o.appendChild(d.createTextNode(T[v][1]))};
 i.addEventListener('input',go);go()}
})();
