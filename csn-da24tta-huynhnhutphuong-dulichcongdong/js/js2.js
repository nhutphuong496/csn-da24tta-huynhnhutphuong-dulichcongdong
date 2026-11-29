const $=id=>document.getElementById(id), vnd=n=>Number(n).toLocaleString('vi-VN')+'đ';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=[{id:1,n:'Homestay vườn dừa',t:'Lưu trú',p:350000,l:'Cầu Kè, Trà Vinh',d:'Phòng mộc giữa vườn dừa, có bữa sáng món quê.',on:true},
{id:2,n:'Bữa cơm Khmer tại nhà',t:'Ẩm thực',p:120000,l:'Ao Bà Om, Trà Vinh',d:'Các món Khmer truyền thống do chủ nhà nấu.',on:true},
{id:3,n:'Tour xuồng ba lá',t:'Tour',p:180000,l:'Tiểu Cần, Trà Vinh',d:'Đi xuồng qua kênh rạch, hái trái cây miệt vườn.',on:false}];
let B=[{id:11,k:'Lê Quốc Bảo',s:1,d:'2026-08-14',g:3,st:'Đã xác nhận'},{id:12,k:'Phạm Gia Hân',s:2,d:'2026-08-22',g:4,st:'Đã xác nhận'},{id:13,k:'Võ Thanh Tùng',s:2,d:'2026-09-09',g:6,st:'Đã xác nhận'},{id:14,k:'Đặng Mỹ Linh',s:3,d:'2026-09-20',g:4,st:'Đã xác nhận'},{id:15,k:'Huỳnh Anh Khoa',s:1,d:'2026-10-11',g:5,st:'Đã xác nhận'},{id:16,k:'Bùi Ngọc Mai',s:2,d:'2026-10-18',g:3,st:'Đã xác nhận'},{id:17,k:'Ngô Đức Thịnh',s:1,d:'2026-11-07',g:4,st:'Đã xác nhận'},{id:18,k:'Lý Thu Trang',s:3,d:'2026-11-15',g:6,st:'Đã xác nhận'},{id:19,k:'Châu Minh Quân',s:2,d:'2026-11-23',g:5,st:'Đã xác nhận'},{id:1,k:'Nguyễn Minh An',s:1,d:'2026-12-05',g:2,st:'Chờ xác nhận'},{id:2,k:'Trần Thu Hà',s:2,d:'2026-12-08',g:4,st:'Đã xác nhận'}];
try{const a=JSON.parse(localStorage.getItem('dlcd2')||'null');if(a){S=a.S;B=a.B}}catch(e){}
const save=()=>{try{localStorage.setItem('dlcd2',JSON.stringify({S,B}))}catch(e){}};
const amt=b=>b.a!=null?b.a:b.g*((S.find(s=>s.id===b.s)||{p:0}).p);
const mlabel=m=>'T'+m.slice(5)+'/'+m.slice(0,4);
const mm=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+' tr':Math.round(n/1e3)+'k';
const sh=(m,d)=>{const t=new Date(+m.slice(0,4),+m.slice(5)-1+d,1);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')};
function revenue(){
  const M={},sel=$('mo');
  B.filter(b=>b.st==='Đã xác nhận').forEach(b=>{const k=b.d.slice(0,7);M[k]=M[k]||{r:0,n:0};M[k].r+=amt(b);M[k].n++});
  const keys=Object.keys(M).sort(),now=new Date().toISOString().slice(0,7);
  if(!keys.length){sel.innerHTML='';$('rs').innerHTML='';$('rt').innerHTML='';$('ch').innerHTML='<div class="empty" style="width:100%">Chưa có lượt đặt nào được xác nhận.</div>';return}
  const cur=M[sel.value]?sel.value:(M[now]?now:keys[keys.length-1]);
  sel.innerHTML=keys.map(k=>`<option value="${k}"${k===cur?' selected':''}>${mlabel(k)}</option>`).join('');
  const L=[-5,-4,-3,-2,-1,0].map(d=>sh(cur,d)),v=k=>M[k]||{r:0,n:0};
  const r=v(cur).r,p=v(L[4]).r,df=r-p,pc=p?Math.round(df/p*100):null;
  $('rs').innerHTML=[[vnd(r),'Doanh thu '+mlabel(cur)],[vnd(p),'Doanh thu '+mlabel(L[4])],[(df>=0?'+':'−')+vnd(Math.abs(df)),'Chênh lệch so với tháng trước'+(pc==null?'':' ('+(pc>=0?'+':'')+pc+'%)')],[v(cur).n,'Lượt đặt đã xác nhận']].map(([a,b])=>`<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
  const mx=Math.max(...L.map(k=>v(k).r),1);
  $('ch').innerHTML=L.map(k=>`<div class="col"><em>${v(k).r?mm(v(k).r):''}</em><div class="bar${k===cur?' cur':''}" style="height:${Math.round(v(k).r/mx*130)}px"></div><small>${mlabel(k).slice(0,-5)}</small></div>`).join('');
  $('rt').innerHTML=L.map(k=>{const a=v(k).r,b=v(sh(k,-1)).r,c=b?Math.round((a-b)/b*100):null;return `<tr><td>${mlabel(k)}</td><td>${v(k).n}</td><td>${vnd(a)}</td><td>${c==null?'–':`<span class="${c>=0?'up':'down'}">${c>=0?'▲ +':'▼ '}${c}%</span>`}</td></tr>`}).join('');
}
let edit=null;
function render(){
  const q=$('q').value.toLowerCase(),f=$('f').value;
  const L=S.filter(s=>(!f||s.t===f)&&(s.n+s.l).toLowerCase().includes(q));
  $('list').innerHTML=L.length?L.map(s=>`<div class="card"><h3>${esc(s.n)}</h3><p>📍 ${esc(s.l)}</p><p>${esc(s.d||'')}</p>
  <div class="row"><span class="price">${vnd(s.p)}</span><span><span class="tag">${s.t}</span> <span class="tag ${s.on?'':'off'}">${s.on?'Đang mở':'Tạm ngừng'}</span></span></div>
  <div class="row acts"><span><button onclick="ed(${s.id})">Sửa</button><button onclick="tg(${s.id})">${s.on?'Tạm ngừng':'Mở lại'}</button></span><button class="del" onclick="rm(${s.id})">Xóa</button></div></div>`).join(''):`<div class="empty" style="grid-column:1/-1">Chưa có dịch vụ nào. Bấm “+ Thêm dịch vụ” để đăng dịch vụ đầu tiên.</div>`;
  const name=id=>(S.find(s=>s.id===id)||{n:'(đã xóa)'}).n;
  $('bk').innerHTML=B.length?B.map(b=>`<tr><td>${esc(b.k)}</td><td>${esc(name(b.s))}</td><td>${b.d.split('-').reverse().join('/')}</td><td>${b.g}</td><td>${vnd(amt(b))}</td><td><span class="tag ${b.st==='Đã hủy'?'off':''}">${b.st}</span></td>
  <td class="acts" style="white-space:nowrap">${b.st==='Chờ xác nhận'?`<button onclick="bs(${b.id},'Đã xác nhận')">Xác nhận</button>`:''}${b.st!=='Đã hủy'?`<button class="del" onclick="bs(${b.id},'Đã hủy')">Hủy</button>`:''}</td></tr>`).join(''):`<tr><td colspan="7" class="empty">Chưa có lượt đặt nào.</td></tr>`;
  const rev=B.filter(b=>b.st==='Đã xác nhận').reduce((a,b)=>a+amt(b),0);
  $('stats').innerHTML=[[S.filter(s=>s.on).length+'/'+S.length,'Dịch vụ đang mở'],[B.filter(b=>b.st==='Chờ xác nhận').length,'Lượt chờ xác nhận'],[B.filter(b=>b.st==='Đã xác nhận').length,'Lượt đã xác nhận'],[vnd(rev),'Tổng doanh thu']].map(([a,b])=>`<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
  revenue();save();
}
function ed(id){edit=S.find(s=>s.id===id);$('dvt').textContent='Sửa dịch vụ';$('n').value=edit.n;$('t').value=edit.t;$('p').value=edit.p;$('l').value=edit.l;$('d').value=edit.d;$('dv').showModal()}
const tg=id=>{const s=S.find(x=>x.id===id);s.on=!s.on;render()};
const rm=id=>{if(confirm('Xóa dịch vụ này?')){S=S.filter(s=>s.id!==id);render()}};
const bs=(id,st)=>{B.find(b=>b.id===id).st=st;render()};
$('add').onclick=()=>{edit=null;$('fv').reset();$('dvt').textContent='Thêm dịch vụ';$('dv').showModal()};
$('addb').onclick=()=>{if(!S.length){alert('Hãy thêm dịch vụ trước.');return}$('fb').reset();$('bs').innerHTML=S.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('');$('db').showModal()};
$('fv').onsubmit=()=>{const o={n:$('n').value,t:$('t').value,p:+$('p').value,l:$('l').value,d:$('d').value};
  if(edit)Object.assign(edit,o);else S.push({id:Date.now(),on:true,...o});render()};
$('fb').onsubmit=()=>{B.unshift({id:Date.now(),k:$('bn').value,s:+$('bs').value,d:$('bd').value,g:+$('bg').value,a:+$('bg').value*S.find(s=>s.id===+$('bs').value).p,st:'Chờ xác nhận'});render()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('q').oninput=$('f').onchange=$('mo').onchange=render;
render();