const $=s=>document.querySelector(s);let videos=[],i=0;
const d=$('#drawer'),o=$('#overlay'),toggle=v=>{d.classList.toggle('open',v);o.classList.toggle('show',v)};
$('#menuBtn').onclick=()=>toggle(true);$('#closeBtn').onclick=()=>toggle(false);o.onclick=()=>toggle(false);
function play(n){if(!videos.length)return;i=(n+videos.length)%videos.length;const v=videos[i];
$('#videoTitle').textContent=v.title;document.title=v.title;$('#counter').textContent=(i+1)+' / '+videos.length;
$('#fbPlayer').src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(v.url)+'&show_text=false';
document.querySelectorAll('.item').forEach((el,k)=>el.classList.toggle('active',k===i))}
$('#prevBtn').onclick=()=>play(i-1);$('#nextBtn').onclick=()=>play(i+1);
(async()=>{let data;try{data=await(await fetch('/api/content')).json()}catch{data=JSON.parse(localStorage.getItem('freedom-auto')||'{}')}
videos=data.videos?.length?data.videos:(data.url?[{title:data.title,url:data.url}]:[]);
localStorage.setItem('freedom-auto',JSON.stringify({videos}));
$('#list').innerHTML=videos.map((v,k)=>`<button class=item data-k=${k}>▶ ${v.title.replace(/</g,'&lt;')}</button>`).join('')||'No videos yet.';
document.querySelectorAll('.item').forEach(el=>el.onclick=()=>play(+el.dataset.k));
if(videos.length)play(0);else $('#status').textContent='Login to CMS to add videos.'})();