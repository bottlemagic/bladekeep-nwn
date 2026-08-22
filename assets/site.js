(function(){
 const q=document.querySelector('#gallerySearch');
 const chips=[...document.querySelectorAll('[data-filter]')];
 const shots=[...document.querySelectorAll('.shot')];
 let filter='all';

 function apply(){
   const s=(q?.value||'').toLowerCase().trim();
   shots.forEach(x=>{
     const okf=filter==='all'||x.dataset.page===filter;
     const oks=!s||x.dataset.name.toLowerCase().includes(s);
     x.style.display=(okf&&oks)?'block':'none';
   });
 }
 q?.addEventListener('input',apply);
 chips.forEach(c=>c.addEventListener('click',()=>{
   chips.forEach(x=>x.classList.remove('active'));
   c.classList.add('active');
   filter=c.dataset.filter;
   apply();
 }));

 const lb=document.querySelector('#lightbox');
 const stage=document.querySelector('.lb-stage');
 const img=document.querySelector('#lbImage');
 const name=document.querySelector('#lbName');
 const dl=document.querySelector('#lbDownload');
 const zoomLabel=document.querySelector('#lbZoomLabel');
 let visible=[],idx=0,zoom=1,autoFit=true;

 function refreshVisible(){visible=shots.filter(x=>x.style.display!=='none');}
 function maxFitZoom(){
   if(!img?.naturalWidth||!img?.naturalHeight)return 1;
   const roomW=Math.max(1,(stage?.clientWidth||window.innerWidth)-24);
   const roomH=Math.max(1,(stage?.clientHeight||window.innerHeight)-24);
   return Math.max(1,Math.min(8,Math.floor(Math.min(roomW/img.naturalWidth,roomH/img.naturalHeight))));
 }
 function applyZoom(next,keepAuto=false){
   if(!img?.naturalWidth)return;
   zoom=Math.max(1,Math.min(8,Math.round(next)));
   img.style.width=(img.naturalWidth*zoom)+'px';
   img.style.height=(img.naturalHeight*zoom)+'px';
   if(zoomLabel)zoomLabel.textContent=zoom+'×';
   if(!keepAuto)autoFit=false;
   if(stage){stage.scrollTop=0;stage.scrollLeft=0;}
 }
 function fitImage(){
   autoFit=true;
   applyZoom(maxFitZoom(),true);
 }
 function openShot(card){
   refreshVisible();
   idx=Math.max(0,visible.indexOf(card));
   show();
   lb?.classList.add('open');
   document.body.style.overflow='hidden';
 }
 function show(){
   const c=visible[idx];
   if(!c)return;
   autoFit=true;
   img.src=c.dataset.src;
   name.textContent=c.dataset.name+' · gallery page '+c.dataset.page;
   dl.href=c.dataset.src;
 }
 function close(){
   lb?.classList.remove('open');
   document.body.style.overflow='';
 }
 img?.addEventListener('load',fitImage);
 shots.forEach(s=>s.addEventListener('click',()=>openShot(s)));
 document.querySelector('#lbClose')?.addEventListener('click',close);
 document.querySelector('#lbPrev')?.addEventListener('click',()=>{idx=(idx-1+visible.length)%visible.length;show();});
 document.querySelector('#lbNext')?.addEventListener('click',()=>{idx=(idx+1)%visible.length;show();});
 document.querySelector('#lbZoomOut')?.addEventListener('click',()=>applyZoom(zoom-1));
 document.querySelector('#lbZoomIn')?.addEventListener('click',()=>applyZoom(zoom+1));
 document.querySelector('#lbFit')?.addEventListener('click',fitImage);
 lb?.addEventListener('click',e=>{if(e.target===lb)close();});
 window.addEventListener('resize',()=>{if(autoFit&&lb?.classList.contains('open'))fitImage();});
 document.addEventListener('keydown',e=>{
   if(!lb?.classList.contains('open'))return;
   if(e.key==='Escape')close();
   if(e.key==='ArrowLeft'){idx=(idx-1+visible.length)%visible.length;show();}
   if(e.key==='ArrowRight'){idx=(idx+1)%visible.length;show();}
   if(e.key==='+'||e.key==='=')applyZoom(zoom+1);
   if(e.key==='-')applyZoom(zoom-1);
   if(e.key==='0')fitImage();
 });
})();
