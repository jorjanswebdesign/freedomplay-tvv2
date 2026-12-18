const $=s=>document.querySelector(s);let token=sessionStorage.getItem('fa_token')||'',mode='password',videos=[];
$('#tabPass').onclick=()=>setMode('password');$('#tabMpin').onclick=()=>setMode('mpin');
function setMode(m){mode=m;$('#tabPass').classList.toggle('active',m==='password');$('#tabMpin').classList.toggle('active',m==='mpin');$('#passWrap').hidden=m!=='password';$('#mpinWrap').hidden=m!=='mpin'}
async function api(p,b){const r=await fetch(p,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(b)});const j=await r.json();if(!r.ok)throw Error(j.error||'Failed');return j}
function render(){$('#rows').innerHTML=videos.map((v,k)=>`<div class=vrow><label>Title<input data-k=${k} data-f=title value="${(v.title||'').replace(/"/g,'&quot;')}"></label><label>Facebook URL<input data-k=${k} data-f=url value="${(v.url||'').replace(/"/g,'&quot;')}"></label><div class=row><button type=button data-up=${k}>↑</button><button type=button data-down=${k}>↓</button><button type=button class=danger data-del=${k}>Delete</button></div></div>`).join('');
document.querySelectorAll('[data-f]').forEach(el=>el.oninput=()=>videos[el.dataset.k][el.dataset.f]=el.value);
document.querySelectorAll('[data-del]').forEach(el=>el.onclick=()=>{videos.splice(el.dataset.del,1);render()});
document.querySelectorAll('[data-up]').forEach(el=>el.onclick=()=>{let k=+el.dataset.up;if(k>0)[videos[k-1],videos[k]]=[videos[k],videos[k-1]];render()});
document.querySelectorAll('[data-down]').forEach(el=>el.onclick=()=>{let k=+el.dataset.down;if(k<videos.length-1)[videos[k+1],videos[k]]=[videos[k],videos[k+1]];render()})}
async function show(){$('#loginForm').hidden=!!token;document.querySelector('.tabs').hidden=!!token;$('#editor').hidden=!token;
if(token){const d=await(await fetch('/api/content')).json();videos=d.videos?.length?d.videos:(d.url?[{title:d.title,url:d.url}]:[{title:'',url:''}]);render()}}
$('#loginForm').onsubmit=async e=>{e.preventDefault();try{token=(await api('/api/login',mode==='mpin'?{mpin:$('#mpin').value}:{password:$('#password').value})).token;sessionStorage.setItem('fa_token',token);show()}catch(x){$('#status').textContent=x.message}};
$('#addBtn').onclick=()=>{videos.push({title:'',url:''});render()};
$('#saveBtn').onclick=async()=>{$('#status').textContent='Publishing…';try{await api('/api/content',{videos:videos.filter(v=>v.title&&v.url)});localStorage.setItem('freedom-auto',JSON.stringify({videos}));$('#status').textContent='✅ Published to GitHub'}catch(x){$('#status').textContent=x.message}};
$('#logout').onclick=()=>{sessionStorage.removeItem('fa_token');location.reload()};show();