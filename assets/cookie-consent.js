(function(){
  var KEY='otd_cookie_consent_v1';
  var GA_ID='G-JQFGRMNDCF';
  var saved=null;
  try{saved=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  function loadAnalytics(){
    if(!saved||saved.analytics!==true||window.__otdGaLoaded)return;
    window.__otdGaLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',GA_ID,{anonymize_ip:true});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(s);
  }
  var css='.otd-cookie{font-family:Poppins,Arial,sans-serif;color:#1D3028}.otd-cookie button{font:inherit;cursor:pointer}.otd-cookie-banner{position:fixed;z-index:99999;left:20px;right:20px;bottom:20px;max-width:1080px;margin:auto;background:#F7F8F4;border:1px solid #D5E2D8;border-radius:20px;box-shadow:0 18px 60px rgba(12,38,25,.22);padding:22px 24px;display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center}.otd-cookie h2{font-size:20px;font-weight:600;margin:0 0 6px;color:#183D2D}.otd-cookie p{font-size:13px;line-height:1.6;margin:0;color:#40594A}.otd-cookie a{color:#28583D;text-decoration:underline}.otd-cookie-actions{display:flex;gap:9px;flex-wrap:wrap;justify-content:flex-end}.otd-cookie-btn{border:1px solid #183D2D;border-radius:999px;padding:10px 16px;background:#183D2D;color:#F6FAF5;font-size:13px;font-weight:600}.otd-cookie-btn.alt{background:#fff;color:#183D2D}.otd-cookie-btn.soft{background:#CFE4D3;color:#183D2D;border-color:#CFE4D3}.otd-cookie-link{display:inline-block;margin:10px 16px 0 0;border:0;background:none;color:inherit;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer}.otd-cookie-backdrop{position:fixed;inset:0;background:rgba(8,25,19,.55);z-index:100000;display:grid;place-items:center;padding:18px}.otd-cookie-modal{width:min(520px,100%);background:#F7F8F4;border:1px solid #D5E2D8;border-radius:20px;padding:24px;box-shadow:0 20px 70px rgba(0,0,0,.25)}.otd-cookie-modal h2{font-size:23px;color:#183D2D;margin:0 0 8px}.otd-cookie-modal p{font-size:13px;line-height:1.6;color:#40594A}.otd-cookie-option{display:flex;justify-content:space-between;gap:18px;padding:14px 0;border-top:1px solid #D5E2D8;font-size:14px}.otd-cookie-option small{display:block;color:#5B7165;font-size:12px;margin-top:3px}.otd-cookie-option input{accent-color:#28583D;width:20px;height:20px}.otd-cookie-modal-actions{display:flex;gap:9px;justify-content:flex-end;flex-wrap:wrap;margin-top:16px}@media(max-width:700px){.otd-cookie-banner{left:10px;right:10px;bottom:10px;padding:18px;grid-template-columns:1fr;gap:14px}.otd-cookie-actions{display:grid;grid-template-columns:1fr 1fr}.otd-cookie-actions .otd-cookie-btn:first-child{grid-column:1/-1}.otd-cookie-btn{padding:11px 10px}.otd-cookie-modal{padding:20px;max-height:90dvh;overflow:auto}}';
  var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
  function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
  function store(v){var wasGranted=!!(saved&&saved.analytics);saved={necessary:true,analytics:!!v.analytics,updatedAt:new Date().toISOString(),version:1};try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}if(saved.analytics){loadAnalytics()}else if(wasGranted&&window.gtag){window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});document.cookie.split(';').forEach(function(part){var name=part.split('=')[0].trim();if(name.indexOf('_ga')===0){document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax'}})}banner.remove();if(backdrop)backdrop.remove()}
  var banner=el('section','otd-cookie otd-cookie-banner');
  banner.setAttribute('role','region');banner.setAttribute('aria-label','Cookie preferences');
  banner.innerHTML='<div><h2>Your privacy matters</h2><p>We use essential storage to make this website work. With your permission, we also use Google Analytics to understand website usage and improve our services. Analytics is optional and stays off unless you opt in. Read our <a href="/privacy-policy/">Privacy Policy</a>.</p></div><div class="otd-cookie-actions"><button class="otd-cookie-btn soft" data-action="accept">Accept all</button><button class="otd-cookie-btn alt" data-action="reject">Reject non-essential</button><button class="otd-cookie-btn alt" data-action="custom">Customise</button></div>';
  var backdrop=null;
  function openSettings(){
    if(backdrop)backdrop.remove();
    backdrop=el('div','otd-cookie otd-cookie-backdrop');
    backdrop.innerHTML='<div class="otd-cookie-modal" role="dialog" aria-modal="true" aria-labelledby="otd-cookie-title"><h2 id="otd-cookie-title">Cookie preferences</h2><p>Choose whether to allow optional analytics. Essential storage is always active because it is needed to remember your choice and operate the site.</p><div class="otd-cookie-option"><div><strong>Essential</strong><small>Security, core functionality and remembering your privacy choice.</small></div><input type="checkbox" checked disabled aria-label="Essential cookies always active"></div><label class="otd-cookie-option"><span><strong>Analytics</strong><small>Google Analytics measurement to help us understand site usage.</small></span><input id="otd-analytics-choice" type="checkbox" '+(saved&&saved.analytics?'checked':'')+'></label><div class="otd-cookie-modal-actions"><button class="otd-cookie-btn alt" data-action="cancel">Cancel</button><button class="otd-cookie-btn" data-action="save">Save my choices</button></div></div>';
    backdrop.addEventListener('click',function(e){if(e.target===backdrop)backdrop.remove()});
    backdrop.querySelector('[data-action="cancel"]').onclick=function(){backdrop.remove()};
    backdrop.querySelector('[data-action="save"]').onclick=function(){store({analytics:backdrop.querySelector('#otd-analytics-choice').checked})};
    document.body.appendChild(backdrop);
  }
  banner.querySelector('[data-action="accept"]').onclick=function(){store({analytics:true})};
  banner.querySelector('[data-action="reject"]').onclick=function(){store({analytics:false})};
  banner.querySelector('[data-action="custom"]').onclick=openSettings;
  function addSettingsLink(){
    var foot=document.querySelector('footer');
    if(!foot)return;
    var link=document.createElement('button');link.type='button';link.className='otd-cookie-link';link.textContent='Cookie settings';link.onclick=openSettings;
    var legal=foot.querySelector('.legal')||foot;
    legal.appendChild(link);
  }
  if(saved&&saved.analytics===true)loadAnalytics();
  if(!saved||saved.necessary!==true)document.body.appendChild(banner);
  addSettingsLink();
})();