(function(){
var KEY="kit_consent_v1",cfg=window.KIT_CFG||{};
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function loadPixel(){
 if(!cfg.pixelId||window.fbq)return;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init',cfg.pixelId);fbq('track','PageView');
 if(window.__purchase){fbq('track','Purchase',{value:window.__purchase.value,currency:window.__purchase.currency,content_name:window.__purchase.name});}
}
function banner(){
 if(document.getElementById("kit-cb"))return;
 var d=document.createElement("div");d.id="kit-cb";
 d.setAttribute("style","position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#14221D;color:#fff;padding:16px 18px;border-radius:14px;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:720px;margin:0 auto");
 d.innerHTML='<div style="margin-bottom:10px">Usamos cookies de marketing (Pixel da Meta) para medir visitas e compras. Só os ativamos se você aceitar. Você pode mudar de ideia no rodapé. <a href="privacidade.html" style="color:#F2B134">Privacidade</a></div><button id="kit-no" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:8px;padding:9px 16px;margin-right:8px;cursor:pointer;font:inherit">Recusar</button><button id="kit-yes" style="background:#F2B134;color:#1B2A25;border:0;border-radius:8px;padding:10px 18px;cursor:pointer;font:inherit;font-weight:700">Aceitar</button>';
 document.body.appendChild(d);
 document.getElementById("kit-yes").onclick=function(){set("yes");d.remove();loadPixel()};
 document.getElementById("kit-no").onclick=function(){set("no");d.remove()};
}
window.__cookies={reopen:function(){var v=document.getElementById("kit-cb");if(v)v.remove();banner()}};
var v=get();if(v==="yes")loadPixel();else if(v!=="no")banner();

document.addEventListener("click",function(e){
 try{
  var a=e.target&&e.target.closest?e.target.closest('a[href*="pay.hotmart.com"]'):null;
  if(!a||!window.fbq)return;
  var h=a.getAttribute("href")||"";
  fbq("track","InitiateCheckout",{value:19.90,currency:"BRL",content_name:"Ceia de Natal BR"});
 }catch(err){}
},true);
})();