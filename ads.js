(function(){var C={"c": "ca-pub-2644564175907177", "top": "8157128824", "bottom": "4648807852"};
function mk(id,sid,h){var el=document.getElementById(id);if(!el||!sid)return false;el.hidden=false;el.style.minHeight=h+'px';var i=document.createElement('ins');i.className='adsbygoogle';i.style.display='block';i.setAttribute('data-ad-client',C.c);i.setAttribute('data-ad-slot',sid);i.setAttribute('data-ad-format','auto');i.setAttribute('data-full-width-responsive','true');el.appendChild(i);return true}
var sn=/^\/(snooker(\/|$)|[^\/]*snooker)/.test(location.pathname)||/^#((sims\/)?snooker(\/|$)|event\/[^\/]*snooker)/.test(location.hash);
var B=document.body,done=false;function go(){if(done||sn||B.dataset.thin!=='')return;done=true;mo.disconnect();
var a=B.dataset.kept==='1'&&mk('ad-top',C.top,100),b=mk('ad-bottom',C.bottom,250);
function watch(id){var el=document.getElementById(id);if(!el||el.hidden)return;var i=el.querySelector('ins');if(!i)return;function sync(){var st=i.getAttribute('data-ad-status');if(st==='filled'){el.classList.remove('adc');el.style.minHeight=''}else if(st==='unfilled'){el.classList.add('adc')}}new MutationObserver(sync).observe(i,{attributes:true,attributeFilter:['data-ad-status']});setTimeout(function(){if(i.getAttribute('data-ad-status')!=='filled'){el.classList.add('adc')}},8000)}
watch('ad-top');watch('ad-bottom');load(a,b)}
var p=document.getElementById('ad-privacy');if(p){p.hidden=false;p.addEventListener('click',function(e){e.preventDefault();var g=window.googlefc=window.googlefc||{};g.callbackQueue=g.callbackQueue||[];g.callbackQueue.push({CONSENT_API_READY:function(){g.showRevocationMessage()}})})}
function load(a,b){if(!(a||b))return;var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(C.c);document.head.appendChild(s);
window.adsbygoogle=window.adsbygoogle||[];if(a)window.adsbygoogle.push({});if(b)window.adsbygoogle.push({})}
var mo=new MutationObserver(go);mo.observe(B,{attributes:true,attributeFilter:['data-thin','data-kept']});setTimeout(go,1500)})();
