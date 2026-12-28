(function(){
 function add(tag,attr){var e=document.createElement(tag);for(var k in attr)e.setAttribute(k,attr[k]);document.head.appendChild(e)}
 add('link',{rel:'manifest',href:'manifest.json'});
 add('meta',{name:'theme-color',content:'#6b4423'});
 add('link',{rel:'apple-touch-icon',href:'icon-192.png'});
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
 window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  var b=document.createElement('button');
  b.className='b';b.textContent='📲 ایپ انسٹال کریں';
  b.onclick=function(){e.prompt();b.remove()};
  document.querySelector('nav').after(b);
 });
})();
