import { ScrollFilmRenderer, validateFilmManifest } from './scroll-film.js?v=8';
let filmRenderer;
const dictionary={
 fa:{skip:'رفتن به محتوا',loading:'در حال آماده‌شدن صحنه…',services:'خدمات من',portfolio:'نمونه‌کارها',about:'دربارهٔ من',role:'شایان لالوها / تولیدکنندهٔ محتوای بصری',headline:'از تصویر،\nتا هویت برند.',intro:'عکاسی، ویدئو، تدوین و طراحی؛ یک مسیر پیوسته برای ساخت محتوای کسب‌وکار شما.',begin:'مسیر ساخت رو ببین',seeWork:'دیدن نمونه‌کارها ↗',five:'پنج خدمت، یک نگاه منسجم',scroll:'اسکرول کن؛ روند ساخت رو ببین.',choose:'از نیازت شروع کن.',short0:'عکاسی و ویدئو',short1:'تدوین ویدئو',short2:'موشن‌گرافیک',short3:'هوش مصنوعی',short4:'محتوای برند',aboutTitle:'من شایانم.\nهمراهِ تصویر برندت.',aboutBody:'برای کسب‌وکارها محتوای بصری می‌سازم. گاهی پشت دوربینم، گاهی پشت میز تدوین و گاهی در حال طراحی. نیاز شما و هویت برندتون، مسیر کار رو مشخص می‌کنه.',aboutMode:'مستقر در قزوین؛ با امکان همکاری ریموت در تدوین، موشن‌گرافیک و محتوای هوش مصنوعی.',contact:'شروع همکاری',contactTitle:'پروژهٔ بعدی،\nاز تو.',contactBody:'از کسب‌وکارت، چیزی که نیاز داری و زمان‌بندی پروژه بگو.',whatsapp:'واتساپ ↗',telegram:'تلگرام ↗',footer:'محتوای بصری، با نگاه شما.',original:'صفحهٔ اصلی فعلی ↗',fallback:'خدمات را با گزینه‌های پایین انتخاب کنید.',group:'انتخاب خدمت'},
 en:{skip:'Skip to content',loading:'Preparing the scene…',services:'My services',portfolio:'Portfolio',about:'About me',role:'SHAYAN LALOOHA / VISUAL CONTENT CREATOR',headline:'From the first frame.\nTo your brand.',intro:'Photography, video, editing and design. One connected process for your business.',begin:'Explore the process',seeWork:'Explore the work ↗',five:'Five services. One point of view.',scroll:'Scroll to explore the process.',choose:'Start with what you need.',short0:'Photo & video',short1:'Video editing',short2:'Motion graphics',short3:'AI content',short4:'Brand content',aboutTitle:'I’m Shayan.\nBehind your brand’s visuals.',aboutBody:'I create visual content for businesses. Sometimes behind the camera, sometimes editing, sometimes designing. Your needs and your brand’s identity shape the work.',aboutMode:'Based in Qazvin, Iran. Available remotely for editing, motion graphics and AI-assisted content.',contact:'Start a project',contactTitle:'Your project.\nOur next move.',contactBody:'Tell me about your business, your brief and your timeline.',whatsapp:'WhatsApp ↗',telegram:'Telegram ↗',footer:'Visual content. Your point of view.',original:'Current homepage ↗',fallback:'Explore the services using the chapter controls.',group:'Choose a service'}
};
const chapters={
 fa:[
  {name:'عکاسی و فیلم‌برداری',question:'برای کسب‌وکارم عکس و ویدئو می‌خوام.',body:'تصویر محصول و خدماتت رو متناسب با هویت برندت ثبت می‌کنم؛ از ایده و چیدمان تا تصویربرداری.',cta:'دربارهٔ تصویربرداری صحبت کنیم',location:'قزوین · سایر شهرها با توافق'},
  {name:'تدوین ویدئو',question:'ویدئو دارم؛ تدوین حرفه‌ای می‌خوام.',body:'ویدئوهای خامت رو به یک روایت منسجم تبدیل می‌کنم؛ با ریتم، صدا و پرداخت بصری متناسب با برندت.',cta:'برای تدوین پروژه دارم',location:'قابل انجام از راه دور'},
  {name:'موشن‌گرافیک',question:'می‌خوام ایده‌ام حرکت کنه.',body:'طراحی و حرکت رو کنار هم می‌گذارم تا ایده، محصول یا خدماتت واضح‌تر و جذاب‌تر معرفی بشه.',cta:'دربارهٔ موشن صحبت کنیم',location:'قابل انجام از راه دور'},
  {name:'محتوای هوش مصنوعی',question:'یک تصویر و اجرای متفاوت می‌خوام.',body:'با ابزارهای هوش مصنوعی، امکان‌های بصری تازه‌ای برای تصاویر و ویدئوهای کسب‌وکارت بررسی و اجرا می‌کنم.',cta:'یک ایدهٔ متفاوت دارم',location:'قابل انجام از راه دور'},
  {name:'محتوای برند و پیج',question:'پیجم محتوای منسجم می‌خواد.',body:'پست، کاور و هایلایت؛ هماهنگ با رنگ و شخصیت برندت. همراه با عکاسی و ویدئو برای همکاری‌های ماهانه در قزوین.',cta:'برای پیجم محتوا می‌خوام',location:'تولید محتوای ماهانه در قزوین'}
 ],
 en:[
  {name:'Photography & video',question:'My business needs photos and video.',body:'Product and service imagery shaped around your brand, from the idea and setup to the shoot.',cta:'Let’s plan a shoot',location:'Qazvin · Other cities by arrangement'},
  {name:'Video editing',question:'I have footage. I need a professional edit.',body:'A coherent story from your raw footage, with rhythm, sound and a visual finish that fits your brand.',cta:'I have an editing project',location:'Available remotely'},
  {name:'Motion graphics',question:'Bring my idea into motion.',body:'Design and movement that make your idea, product or service clearer and more engaging.',cta:'Let’s talk about motion',location:'Available remotely'},
  {name:'AI-assisted content',question:'I want a different visual approach.',body:'Exploring and creating new visual possibilities for your business’s images and videos using AI tools.',cta:'I have a visual idea',location:'Available remotely'},
  {name:'Brand & feed content',question:'My feed needs a clear visual identity.',body:'Posts, covers and highlights aligned with your brand. Photography and video for monthly on-location work in Qazvin.',cta:'Let’s create brand content',location:'Monthly on-location work in Qazvin'}
 ]
};

Object.assign(dictionary.fa,{loading:'در حال آماده‌شدن حرکت…',failed:'تصویر بارگذاری نشد؛ دوباره امتحان کن.',retry:'تلاش دوباره',original:'بازگشت به بالا ↑'});
Object.assign(dictionary.en,{loading:'Preparing the animation…',failed:'The visual could not load. Please retry.',retry:'Try again',original:'Back to top ↑'});
const modes=['CAPTURE','EDIT','MOTION','CREATE','BRAND'];
const tags={fa:[['عکس محصول','ویدئوی برند','تولید در محل'],['روایت و ریتم','رنگ و صدا','همکاری ریموت'],['طراحی متحرک','معرفی محصول','حرکت هدفمند'],['ایده‌پردازی بصری','تصویر و ویدئو','اجرای خلاق'],['پست و کاور','هایلایت','هویت بصری']],en:[['Product imagery','Brand video','On-location'],['Story & rhythm','Color & sound','Remote work'],['Design in motion','Product stories','Purposeful movement'],['Visual concepts','Image & video','Creative execution'],['Posts & covers','Highlights','Visual identity']]};
const canvas=document.getElementById('device-scene'),loading=document.getElementById('model-loading'),content=document.getElementById('service-panels'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'fa',panels=[],markers=[],active=-1,ready=false,pending=false,lastTime=0;
const target={phase:0,opacity:0},current={phase:0,opacity:0};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t);};
function renderPanels(){
 content.innerHTML=chapters[lang].map((c,i)=>`<section class="service-panel" id="service-${i}" data-service="${i}" aria-labelledby="service-title-${i}"><div class="service-chapter"><strong>${String(i+1).padStart(2,'0')}</strong><span>${modes[i]}</span><i></i></div><div class="service-watermark" aria-hidden="true">${String(i+1).padStart(2,'0')}</div><div class="device-slot" aria-hidden="true"></div><div class="service-copy"><p class="service-question">${c.question}</p><h2 id="service-title-${i}">${c.name}</h2><p class="service-description">${c.body}</p><ul class="service-tags">${tags[lang][i].map(s=>`<li>${s}</li>`).join('')}</ul><a class="solid-link" target="_blank" rel="noopener noreferrer" href="https://wa.me/989120982167?text=${encodeURIComponent(lang==='fa'?`سلام شایان، دربارهٔ ${c.name} می‌خواستم صحبت کنم.`:`Hi Shayan, I’d like to discuss ${c.name.toLowerCase()}.`)}"><span>${c.cta}</span><span aria-hidden="true">↗</span></a><p class="service-location">${c.location}</p></div><div class="service-divider"><span>${String(i+1).padStart(2,'0')} / 05</span><i></i></div></section>`).join('');
 panels=[...content.querySelectorAll('.service-panel')];
}
function translate(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';
 document.querySelectorAll('[data-copy]').forEach(el=>{if(dictionary[lang][el.dataset.copy]!==undefined)el.textContent=dictionary[lang][el.dataset.copy];});
 const button=document.getElementById('journey-language');button.textContent=lang==='fa'?'EN ↗':'فارسی ↗';button.setAttribute('aria-label',lang==='fa'?'Switch to English':'تغییر زبان به فارسی');
 document.querySelectorAll('.portfolio-link').forEach(a=>a.href='work.html'+(lang==='en'?'?lang=en':''));document.getElementById('original-site').href='#';document.getElementById('film-retry').textContent=dictionary[lang].retry;
 document.querySelectorAll('img[src="assets/shayan.jpg"]').forEach(img=>img.alt=lang==='fa'?'شایان لالوها':'Shayan Lalooha');
 document.title=lang==='fa'?'تولید محتوا در قزوین و تدوین ریموت | شایان لالوها':'Content Production & Remote Video Editing | Shayan Lalooha';
 const servicePages=document.getElementById('service-pages');
 if(servicePages){
  const labels=lang==='fa'
   ? ['برای پروژه‌ات دنبال چه خدمتی هستی؟','تولید محتوا در قزوین','تدوین ویدیو از راه دور']
   : ['What do you need for your project?','International creative collaboration','Remote video editing'];
  const [heading,local,remote]=servicePages.querySelectorAll('h2, a');
  [heading.textContent,local.textContent,remote.textContent]=labels;
  local.href=lang==='en'?'#contact':'content-production-qazvin.html';
  remote.href=lang==='en'?'remote-video-editing-en.html':'remote-video-editing.html';
 }
 document.querySelector('.chapter-rail').setAttribute('aria-label',dictionary[lang].group);renderPanels();active=-1;measure();
}
function measure(){markers=panels.map(p=>scrollY+p.getBoundingClientRect().top+innerHeight*.42);updateTarget();}
function updateTarget(){
 const point=scrollY+innerHeight*.5;let phase=0;
 for(let i=0;i<markers.length;i++){if(point>=markers[i])phase=i+(i<4?clamp((point-markers[i])/(markers[i+1]-markers[i]),0,1):0);}
 target.phase=phase;
 const enter=1-smooth(innerHeight*.08,innerHeight*.65,panels[0].getBoundingClientRect().top);
 target.opacity=enter*clamp((document.getElementById('about').getBoundingClientRect().top-innerHeight*.08)/(innerHeight*.6),0,1);
 const index=Math.min(4,Math.floor(phase+.52));if(index!==active){active=index;document.querySelectorAll('[data-chapter]').forEach((el,i)=>{if(i===index)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});}
 const visible=document.getElementById('services').getBoundingClientRect().top<innerHeight*.4&&target.opacity>.05;document.body.classList.toggle('in-services',visible);
 document.querySelector('.reading-progress i').style.transform=`scaleX(${clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1)})`;
 requestDraw();
}
function requestDraw(){if(!pending){pending=true;requestAnimationFrame(renderFrame);}}
function renderFrame(now){
 pending=false;const dt=Math.min((now-lastTime)/1000,.05)||.016;lastTime=now;
 const ease=reduced.matches?1:1-Math.exp(-dt*6);let moving=false;
 for(const key of Object.keys(current)){
  const delta=target[key]-current[key];
  if(Math.abs(delta)>.00015){current[key]+=delta*ease;moving=true;}else current[key]=target[key];
 }
 canvas.style.opacity=String(current.opacity);
 if(ready&&current.opacity>.001&&!document.hidden){
  const painted=filmRenderer.render({phase:current.phase,mobile:innerWidth<=760,panels,visibleTop:panels[0].getBoundingClientRect().top,visibleBottom:document.getElementById('about').getBoundingClientRect().top});
  if(painted)document.body.classList.add('film-ready');
  const status=filmRenderer.mediaState;
  loading.hidden=reduced.matches||status==='ready';
  loading.textContent=status==='failed'?dictionary[lang].failed:dictionary[lang].loading;
  document.getElementById('film-retry').hidden=status!=='failed';
 }else{
  loading.hidden=true;document.getElementById('film-retry').hidden=true;
 }
 if(moving)requestDraw();
}
function resize(){measure();}
function fallback(){
 document.body.classList.add('render-unavailable');document.body.classList.remove('film-ready');
 canvas.hidden=true;loading.hidden=true;
}

document.getElementById('journey-language').addEventListener('click',()=>{lang=lang==='fa'?'en':'fa';const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);translate();});
document.querySelectorAll('[data-chapter]').forEach((a,i)=>a.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const delta=lang==='fa'?-1:1,index=event.key==='Home'?0:event.key==='End'?4:(i+(event.key==='ArrowRight'?delta:-delta)+5)%5;document.querySelectorAll('[data-chapter]')[index].focus();}));
document.getElementById('film-retry').addEventListener('click',()=>filmRenderer?.retry());
addEventListener('scroll',updateTarget,{passive:true});addEventListener('resize',resize);reduced.addEventListener('change',updateTarget);document.addEventListener('visibilitychange',()=>{lastTime=0;requestDraw();});
translate();
try{
 await document.fonts.ready;
 const response=await fetch('assets/films/manifest.json',{cache:'no-cache'});
 if(!response.ok)throw new Error('The service film manifest is unavailable.');
 const manifest=await response.json();
 if(!validateFilmManifest(manifest))throw new Error('The complete service film is unavailable.');
 filmRenderer=new ScrollFilmRenderer(canvas,manifest,{onInvalidate:requestDraw,reducedMotion:()=>reduced.matches});
 document.body.classList.add('film-mode');ready=true;resize();
}catch(error){console.error('The service film could not start.',error);fallback();}
addEventListener('pagehide',event=>{if(!event.persisted)filmRenderer?.dispose();});
addEventListener('pageshow',()=>{lastTime=0;requestDraw();});
