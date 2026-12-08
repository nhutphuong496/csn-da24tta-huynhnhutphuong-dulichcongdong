/* ===== Trang quản lí dịch vụ – Du lịch cộng đồng Trà Vinh ===== */
const $ = id => document.getElementById(id);
const vnd = n => Number(n).toLocaleString('vi-VN') + 'đ';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const isoDate = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());   // theo giờ máy, không lệch múi giờ
const dmy = s => s.split('-').reverse().join('/');
const KEY = 'dlcd3', KEY_OLD = 'dlcd2';

const ANH = [
  ['../assets/4.jpg',        'Homestay ven hồ'],
  ['../assets/14.jpg',       'Nhà nghỉ bên hồ'],
  ['../assets/3.jpg',        'Bún nước lèo – ẩm thực'],
  ['../assets/duasap.jpg',   'Mâm đặc sản'],
  ['../assets/banhtet.jpg',  'Làm bánh tét'],
  ['../assets/2.jpg',        'Hồ sen hoàng hôn'],
  ['../assets/5.jpg',        'Ao Bà Om'],
  ['../assets/8.jpg',        'Chùa Âng'],
  ['../assets/9.jpg',        'Cồn Chim'],
  ['../assets/6.jpg',        'Biển Ba Động'],
  ['../assets/10.jpg',       'Bảo tàng Dừa sáp']
];
const ANH_MAC_DINH = { 'Lưu trú': ANH[0][0], 'Ẩm thực': ANH[2][0], 'Tour': ANH[8][0], 'Trải nghiệm': ANH[4][0] };

/* ---------- Dữ liệu mẫu ---------- */
function duLieuMau() {
  const homNay = new Date(), cong = n => { const d = new Date(homNay); d.setDate(d.getDate() + n); return isoDate(d); };
  return {
    S: [
      { id: 1, n: 'Homestay vườn dừa', t: 'Lưu trú', p: 350000, l: 'Cầu Kè, Trà Vinh', d: 'Phòng mộc giữa vườn dừa, có bữa sáng món quê.', on: true, img: ANH[0][0], cap: 6, ph: '0385394724' },
      { id: 2, n: 'Bữa cơm Khmer tại nhà', t: 'Ẩm thực', p: 120000, l: 'Ao Bà Om, Trà Vinh', d: 'Các món Khmer truyền thống do chủ nhà nấu.', on: true, img: ANH[2][0], cap: 12, ph: '0385394724' },
      { id: 3, n: 'Tour xuồng ba lá', t: 'Tour', p: 180000, l: 'Tiểu Cần, Trà Vinh', d: 'Đi xuồng qua kênh rạch, hái trái cây miệt vườn.', on: false, img: ANH[8][0], cap: 8, ph: '0385394724' }
    ],
    B: [
      { id: 11, k: 'Lê Quốc Bảo', s: 1, d: '2026-08-14', g: 3, st: 'Đã xác nhận' },
      { id: 12, k: 'Phạm Gia Hân', s: 2, d: '2026-08-22', g: 4, st: 'Đã xác nhận' },
      { id: 13, k: 'Võ Thanh Tùng', s: 2, d: '2026-09-09', g: 6, st: 'Đã xác nhận' },
      { id: 14, k: 'Đặng Mỹ Linh', s: 3, d: '2026-09-20', g: 4, st: 'Đã xác nhận' },
      { id: 15, k: 'Huỳnh Anh Khoa', s: 1, d: '2026-10-11', g: 5, st: 'Đã xác nhận' },
      { id: 16, k: 'Bùi Ngọc Mai', s: 2, d: '2026-10-18', g: 3, st: 'Đã xác nhận' },
      { id: 17, k: 'Ngô Đức Thịnh', s: 1, d: '2026-11-07', g: 4, st: 'Đã xác nhận' },
      { id: 18, k: 'Lý Thu Trang', s: 3, d: '2026-11-15', g: 6, st: 'Đã xác nhận' },
      { id: 19, k: 'Châu Minh Quân', s: 2, d: '2026-11-23', g: 5, st: 'Đã xác nhận' },
      { id: 1, k: 'Nguyễn Minh An', s: 1, d: '2026-12-05', g: 2, st: 'Chờ xác nhận' },
      { id: 2, k: 'Trần Thu Hà', s: 2, d: '2026-12-08', g: 4, st: 'Đã xác nhận', note: 'Ăn ít cay' },
      { id: 3, k: 'Phan Bảo Ngọc', s: 1, d: cong(2), g: 3, st: 'Chờ xác nhận', ph: '0912345678', note: 'Cần thêm 1 giường phụ' },
      { id: 4, k: 'Trương Hoàng Nam', s: 2, d: cong(5), g: 8, st: 'Đã xác nhận', ph: '0987654321', note: 'Đoàn công ty, ăn chay 2 người' }
    ]
  };
}

let S, B;
function chuanHoa() {
  S.forEach(s => { s.img = s.img || ANH_MAC_DINH[s.t] || ANH[0][0]; s.cap = s.cap || 4; s.ph = s.ph || ''; s.d = s.d || ''; });
  B.forEach(b => {                       // "đóng băng" thành tiền để đổi giá sau này không làm lệch doanh thu cũ
    if (b.a == null) b.a = b.g * ((S.find(s => s.id === b.s) || { p: 0 }).p);
    b.ph = b.ph || ''; b.note = b.note || '';
  });
}
function nap() {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(KEY_OLD) || 'null');
    if (a && Array.isArray(a.S) && Array.isArray(a.B)) { S = a.S; B = a.B; chuanHoa(); return; }
  } catch (e) {}
  const m = duLieuMau(); S = m.S; B = m.B; chuanHoa();
}
const luu = () => { try { localStorage.setItem(KEY, JSON.stringify({ S, B })); } catch (e) {} };
nap();

/* ---------- Tiện ích ---------- */
const tenDV = id => (S.find(s => s.id === id) || { n: '(đã xóa)' }).n;
const mlabel = m => 'T' + m.slice(5) + '/' + m.slice(0, 4);
const mm = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + ' tr' : Math.round(n / 1e3) + 'k';
const sh = (m, d) => { const t = new Date(+m.slice(0, 4), +m.slice(5) - 1 + d, 1); return t.getFullYear() + '-' + pad(t.getMonth() + 1); };
const lopTrangThai = st => st === 'Đã xác nhận' ? 'ok' : st === 'Đã hủy' ? 'cancel' : 'wait';
const bsx = b => b.st === 'Đã xác nhận';
const chuanDT = s => String(s || '').replace(/[^\d+]/g, '');
const hienDT = s => s ? `<a href="tel:${esc(chuanDT(s))}" style="color:inherit">${esc(s)}</a>` : '';

let toastT;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
}
function hoi(tieuDe, noiDung, nutDongY) {
  return new Promise(res => {
    $('dct').textContent = tieuDe; $('dcm').textContent = noiDung; $('dcy').textContent = nutDongY || 'Đồng ý';
    const d = $('dc');
    d.addEventListener('close', () => res(d.returnValue === 'yes'), { once: true });
    d.returnValue = 'no'; d.showModal();
  });
}
function taiFile(ten, noiDung, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([noiDung], { type: mime }));
  a.download = ten; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- Doanh thu theo tháng ---------- */
function doanhThu() {
  const M = {}, sel = $('mo');
  B.filter(bsx).forEach(b => { const k = b.d.slice(0, 7); M[k] = M[k] || { r: 0, n: 0 }; M[k].r += b.a; M[k].n++; });
  const keys = Object.keys(M).sort(), now = isoDate(new Date()).slice(0, 7);
  if (!keys.length) {
    sel.innerHTML = ''; $('rs').innerHTML = ''; $('rt').innerHTML = '';
    $('ch').innerHTML = '<div class="empty" style="width:100%">Chưa có lượt đặt nào được xác nhận.</div>'; return;
  }
  const cur = M[sel.value] ? sel.value : (M[now] ? now : keys[keys.length - 1]);
  sel.innerHTML = keys.map(k => `<option value="${k}"${k === cur ? ' selected' : ''}>${mlabel(k)}</option>`).join('');
  const L = [-5, -4, -3, -2, -1, 0].map(d => sh(cur, d)), v = k => M[k] || { r: 0, n: 0 };
  const r = v(cur).r, p = v(L[4]).r, df = r - p, pc = p ? Math.round(df / p * 100) : null;
  $('rs').innerHTML = [
    [vnd(r), 'Doanh thu ' + mlabel(cur)],
    [vnd(p), 'Doanh thu ' + mlabel(L[4])],
    [(df >= 0 ? '+' : '−') + vnd(Math.abs(df)), 'Chênh lệch so với tháng trước' + (pc == null ? '' : ' (' + (pc >= 0 ? '+' : '') + pc + '%)')],
    [v(cur).n, 'Lượt đặt đã xác nhận']
  ].map(([a, b]) => `<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
  const mx = Math.max(...L.map(k => v(k).r), 1);
  $('ch').innerHTML = L.map(k => `<div class="col"><em>${v(k).r ? mm(v(k).r) : ''}</em><div class="bar${k === cur ? ' cur' : ''}" style="height:${Math.round(v(k).r / mx * 130)}px"></div><small>${mlabel(k).slice(0, -5)}</small></div>`).join('');
  $('rt').innerHTML = L.map(k => {
    const a = v(k).r, b = v(sh(k, -1)).r, c = b ? Math.round((a - b) / b * 100) : null;
    return `<tr><td>${mlabel(k)}</td><td>${v(k).n}</td><td>${vnd(a)}</td><td>${c == null ? '–' : `<span class="${c >= 0 ? 'up' : 'down'}">${c >= 0 ? '▲ +' : '▼ '}${c}%</span>`}</td></tr>`;
  }).join('');

}

/* ---------- Tổng quan + lịch sắp tới ---------- */
function tongQuan() {
  const xn = B.filter(bsx), cho = B.filter(b => b.st === 'Chờ xác nhận'), huy = B.filter(b => b.st === 'Đã hủy');
  const rev = xn.reduce((a, b) => a + b.a, 0), khach = xn.reduce((a, b) => a + b.g, 0);
  const tb = xn.length ? Math.round(rev / xn.length) : 0;
  const tiLeHuy = B.length ? Math.round(huy.length / B.length * 100) : 0;
  const hn = isoDate(new Date()), sau = new Date(); sau.setDate(sau.getDate() + 14);
  const sapToi = B.filter(b => b.st !== 'Đã hủy' && b.d >= hn && b.d <= isoDate(sau)).length;
  const thang = hn.slice(0, 7);
  const revThang = xn.filter(b => b.d.slice(0, 7) === thang).reduce((a, b) => a + b.a, 0);
  $('stats').innerHTML = [
    [S.filter(s => s.on).length + '/' + S.length, 'Dịch vụ đang mở', '', false],
    [cho.length, 'Lượt chờ xác nhận', cho.length ? 'Cần xử lý' : 'Không có việc tồn', cho.length > 0],
    [xn.length, 'Lượt đã xác nhận', khach + ' khách', false],
    [vnd(rev), 'Tổng doanh thu', '', false],
    [vnd(revThang), 'Doanh thu tháng này', mlabel(thang), false],
    [vnd(tb), 'Trung bình mỗi lượt', '', false],
    [sapToi, 'Lượt sắp tới (14 ngày)', '', false],
    [tiLeHuy + '%', 'Tỉ lệ hủy', huy.length + '/' + B.length + ' lượt', false]
  ].map(([a, b, c, w]) => `<div class="stat"><b${w ? ' class="warn"' : ''}>${a}</b><span>${b}</span>${c ? `<small>${c}</small>` : ''}</div>`).join('');

  const hnDate = new Date(hn + 'T00:00:00');
  const ds = B.filter(b => b.st !== 'Đã hủy' && b.d >= hn && b.d <= isoDate(sau)).sort((a, b) => a.d.localeCompare(b.d));
  $('upc').innerHTML = ds.length ? ds.map(b => {
    const n = Math.round((new Date(b.d + 'T00:00:00') - hnDate) / 864e5);
    const khiNao = n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : 'Còn ' + n + ' ngày · ' + dmy(b.d);
    return `<div class="upc-item ${bsx(b) ? 'ok' : ''}"><div class="when">${khiNao}</div><b>${esc(b.k)}</b>
      <p>${esc(tenDV(b.s))} · ${b.g} khách</p>${b.ph ? `<p>📞 ${hienDT(b.ph)}</p>` : ''}${b.note ? `<p>📝 ${esc(b.note)}</p>` : ''}
      <span class="tag ${lopTrangThai(b.st)}">${b.st}</span></div>`;
  }).join('') : '<div class="empty panel" style="grid-column:1/-1">Chưa có lượt đặt nào trong 14 ngày tới.</div>';
}

/* ---------- Dịch vụ ---------- */
const thongKeDV = id => {
  const L = B.filter(b => b.s === id && bsx(b));
  return { luot: L.length, khach: L.reduce((a, b) => a + b.g, 0), rev: L.reduce((a, b) => a + b.a, 0) };
};
function dsDichVu() {
  const q = $('q').value.toLowerCase().trim(), f = $('f').value, fs = $('fs').value, so = $('so').value;
  let L = S.filter(s => (!f || s.t === f) && (!fs || (fs === 'on') === s.on) && (s.n + ' ' + s.l).toLowerCase().includes(q));
  if (so === 'name') L.sort((a, b) => a.n.localeCompare(b.n, 'vi'));
  else if (so === 'pasc') L.sort((a, b) => a.p - b.p);
  else if (so === 'pdesc') L.sort((a, b) => b.p - a.p);
  else if (so === 'rev') L.sort((a, b) => thongKeDV(b.id).rev - thongKeDV(a.id).rev);
  else L.sort((a, b) => b.id - a.id);
  $('list').innerHTML = L.length ? L.map(s => {
    const k = thongKeDV(s.id);
    return `<div class="card sv ${s.on ? '' : 'off'}">
      <img class="thumb" src="${esc(s.img)}" alt="${esc(s.n)}" loading="lazy" data-act="xem" data-id="${s.id}" style="cursor:pointer" title="Bấm để xem chi tiết">
      <div class="body"><h3>${esc(s.n)}</h3><p>📍 ${esc(s.l)}</p><p>${esc(s.d)}</p>
      <div class="row"><span class="price">${vnd(s.p)}</span><span><span class="tag">${esc(s.t)}</span> <span class="tag ${s.on ? 'ok' : 'off'}">${s.on ? 'Đang mở' : 'Tạm ngừng'}</span></span></div>
      <div class="mini"><span>👥 Tối đa <b>${s.cap}</b></span><span>📅 <b>${k.luot}</b> lượt</span><span>💰 <b>${k.rev ? mm(k.rev) : '0đ'}</b></span></div>
      <div class="row acts"><span><button data-act="xem" data-id="${s.id}">Chi tiết</button><button data-act="sua" data-id="${s.id}">Sửa</button><button data-act="bat" data-id="${s.id}">${s.on ? 'Tạm ngừng' : 'Mở lại'}</button></span><button class="del" data-act="xoa" data-id="${s.id}">Xóa</button></div></div></div>`;
  }).join('') : `<div class="empty" style="grid-column:1/-1">${S.length ? 'Không có dịch vụ nào khớp bộ lọc.' : 'Chưa có dịch vụ nào. Bấm “+ Thêm dịch vụ” để đăng dịch vụ đầu tiên.'}</div>`;
}

/* ---------- Đặt chỗ ---------- */
let dsDangHien = [];
function dsDatCho() {
  const q = $('bq').value.toLowerCase().trim(), f = $('bf').value;
  dsDangHien = B.filter(b => (!f || b.st === f) && (b.k + ' ' + b.ph + ' ' + tenDV(b.s) + ' ' + b.note).toLowerCase().includes(q))
                .sort((a, b) => b.d.localeCompare(a.d) || b.id - a.id);
  $('bk').innerHTML = dsDangHien.length ? dsDangHien.map(b => `<tr>
    <td><b>${esc(b.k)}</b>${b.ph ? `<br><small>📞 ${hienDT(b.ph)}</small>` : ''}${b.note ? `<br><small>📝 ${esc(b.note)}</small>` : ''}</td>
    <td>${esc(tenDV(b.s))}</td><td>${dmy(b.d)}</td><td>${b.g}</td><td>${vnd(b.a)}</td>
    <td><span class="tag ${lopTrangThai(b.st)}">${b.st}</span></td>
    <td class="acts" style="white-space:nowrap">${b.st === 'Chờ xác nhận' ? `<button data-act="xn" data-id="${b.id}">Xác nhận</button>` : ''}${b.st === 'Đã hủy' ? `<button data-act="khoiphuc" data-id="${b.id}">Khôi phục</button>` : `<button data-act="suab" data-id="${b.id}">Sửa</button><button class="del" data-act="huy" data-id="${b.id}">Hủy</button>`}${b.st === 'Đã hủy' ? `<button class="del" data-act="xoab" data-id="${b.id}">Xóa</button>` : ''}</td></tr>`).join('')
    : `<tr><td colspan="7" class="empty">${B.length ? 'Không có lượt đặt nào khớp bộ lọc.' : 'Chưa có lượt đặt nào.'}</td></tr>`;
  $('bkn').textContent = B.length ? `Hiển thị ${dsDangHien.length}/${B.length} lượt đặt.` : '';
}

function render() { tongQuan(); dsDichVu(); dsDatCho(); doanhThu(); luu(); }

/* ---------- Hộp thoại dịch vụ ---------- */
let edit = null, editB = null, xemId = null;
$('im').innerHTML = ANH.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
function moFormDV(s) {
  edit = s || null; $('fv').reset();
  $('dvt').textContent = s ? 'Sửa dịch vụ' : 'Thêm dịch vụ';
  if (s) { $('n').value = s.n; $('t').value = s.t; $('p').value = s.p; $('l').value = s.l; $('d').value = s.d; $('cap').value = s.cap; $('ph').value = s.ph; $('im').value = s.img; }
  $('dv').showModal();
}
$('t').onchange = () => { if (!edit) $('im').value = ANH_MAC_DINH[$('t').value]; };
$('add').onclick = () => { moFormDV(null); $('im').value = ANH_MAC_DINH[$('t').value]; };
$('fv').onsubmit = e => {
  e.preventDefault();
  const o = { n: $('n').value.trim(), t: $('t').value, p: +$('p').value, l: $('l').value.trim(), d: $('d').value.trim(), cap: +$('cap').value, ph: $('ph').value.trim(), img: $('im').value };
  if (edit) Object.assign(edit, o); else S.push({ id: Date.now(), on: true, ...o });
  toast(edit ? 'Đã cập nhật dịch vụ' : 'Đã thêm dịch vụ mới');
  $('dv').close(); render();
};

function xemDV(id) {
  const s = S.find(x => x.id === id); if (!s) return; xemId = id;
  const k = thongKeDV(id), L = B.filter(b => b.s === id).sort((a, b) => b.d.localeCompare(a.d));
  $('ddc').innerHTML = `<img class="dtl-img" src="${esc(s.img)}" alt="${esc(s.n)}">
    <h3 style="margin:0 0 6px">${esc(s.n)}</h3>
    <p style="margin:0;color:var(--muted)">📍 ${esc(s.l)}</p>
    <p style="margin:8px 0">${esc(s.d) || '<i>Chưa có mô tả.</i>'}</p>
    <span class="tag">${esc(s.t)}</span> <span class="tag ${s.on ? 'ok' : 'off'}">${s.on ? 'Đang mở' : 'Tạm ngừng'}</span>
    <div class="kv"><div><b>${vnd(s.p)}</b><span>Giá / khách</span></div><div><b>${s.cap}</b><span>Sức chứa tối đa</span></div><div><b>${k.luot}</b><span>Lượt đã xác nhận</span></div><div><b>${k.khach}</b><span>Tổng khách</span></div><div><b>${vnd(k.rev)}</b><span>Doanh thu</span></div>${s.ph ? `<div><b style="font-size:15px">${hienDT(s.ph)}</b><span>SĐT liên hệ</span></div>` : ''}</div>
    <h4 style="margin:14px 0 8px">Lịch sử đặt chỗ (${L.length})</h4>
    ${L.length ? `<ul class="dtl-list">${L.map(b => `<li><span>${dmy(b.d)} · ${esc(b.k)} · ${b.g} khách</span><span class="tag ${lopTrangThai(b.st)}">${b.st}</span></li>`).join('')}</ul>` : '<p class="hint">Chưa có lượt đặt nào cho dịch vụ này.</p>'}`;
  $('dd').showModal();
}
$('dde').onclick = () => { const s = S.find(x => x.id === xemId); $('dd').close(); if (s) moFormDV(s); };

/* ---------- Hộp thoại đặt chỗ ---------- */
function capNhatTongTien() {
  const s = S.find(x => x.id === +$('bs').value), g = +$('bg').value || 0;
  if (!s) { $('bsum').textContent = ''; return; }
  $('bsum').textContent = `Thành tiền dự kiến: ${vnd(g * s.p)} (${g} × ${vnd(s.p)})` + (g > s.cap ? ` ⚠ Vượt sức chứa tối đa ${s.cap} khách.` : '');
}
function moFormB(b) {
  if (!S.length) { toast('Hãy thêm dịch vụ trước.'); return; }
  editB = b || null; $('fb').reset();
  $('dbt').textContent = b ? 'Sửa lượt đặt' : 'Ghi nhận lượt đặt';
  $('bs').innerHTML = S.map(s => `<option value="${s.id}">${esc(s.n)}${s.on ? '' : ' (tạm ngừng)'}</option>`).join('');
  if (b) { $('bn').value = b.k; $('bp').value = b.ph; $('bs').value = b.s; $('bd').value = b.d; $('bg').value = b.g; $('bnote').value = b.note; }
  else $('bd').value = isoDate(new Date());
  capNhatTongTien(); $('db').showModal();
}
$('addb').onclick = () => moFormB(null);
$('bs').onchange = $('bg').oninput = capNhatTongTien;
$('fb').onsubmit = e => {
  e.preventDefault();
  const sid = +$('bs').value, g = +$('bg').value, s = S.find(x => x.id === sid);
  const o = { k: $('bn').value.trim(), ph: $('bp').value.trim(), s: sid, d: $('bd').value, g, a: g * s.p, note: $('bnote').value.trim() };
  if (editB) Object.assign(editB, o); else B.unshift({ id: Date.now(), st: 'Chờ xác nhận', ...o });
  toast(editB ? 'Đã cập nhật lượt đặt' : 'Đã ghi nhận lượt đặt'); $('db').close(); render();
};

/* ---------- Bấm nút trong danh sách ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const id = +el.dataset.id, act = el.dataset.act;
  if (act === 'xem') xemDV(id);
  else if (act === 'sua') moFormDV(S.find(s => s.id === id));
  else if (act === 'bat') { const s = S.find(x => x.id === id); s.on = !s.on; toast(s.on ? 'Đã mở lại dịch vụ' : 'Đã tạm ngừng dịch vụ'); render(); }
  else if (act === 'xoa') {
    const s = S.find(x => x.id === id), n = B.filter(b => b.s === id).length;
    if (await hoi('Xóa dịch vụ?', `“${s.n}” sẽ bị xóa.` + (n ? ` Có ${n} lượt đặt liên quan vẫn được giữ lại (hiện là “đã xóa”).` : ''), 'Xóa')) { S = S.filter(x => x.id !== id); toast('Đã xóa dịch vụ'); render(); }
  }
  else if (act === 'xn') { B.find(b => b.id === id).st = 'Đã xác nhận'; toast('Đã xác nhận lượt đặt'); render(); }
  else if (act === 'khoiphuc') { B.find(b => b.id === id).st = 'Chờ xác nhận'; toast('Đã khôi phục về “Chờ xác nhận”'); render(); }
  else if (act === 'suab') moFormB(B.find(b => b.id === id));
  else if (act === 'huy') {
    const b = B.find(x => x.id === id);
    if (await hoi('Hủy lượt đặt?', `Hủy lượt đặt của ${b.k} ngày ${dmy(b.d)}?`, 'Hủy lượt đặt')) { b.st = 'Đã hủy'; toast('Đã hủy lượt đặt'); render(); }
  }
  else if (act === 'xoab') {
    const b = B.find(x => x.id === id);
    if (await hoi('Xóa hẳn lượt đặt?', `Xóa vĩnh viễn lượt đặt của ${b.k}?`, 'Xóa')) { B = B.filter(x => x.id !== id); toast('Đã xóa lượt đặt'); render(); }
  }
});
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());

/* ---------- Bộ lọc ---------- */
['q', 'f', 'fs', 'so'].forEach(i => $(i).addEventListener('input', dsDichVu));
['bq', 'bf'].forEach(i => $(i).addEventListener('input', dsDatCho));
$('mo').onchange = doanhThu;

/* ---------- Xuất CSV ---------- */
$('csv').onclick = () => {
  if (!B.length) { toast('Chưa có lượt đặt để xuất.'); return; }
  const o = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const dong = [['Khách', 'SĐT', 'Dịch vụ', 'Ngày', 'Số khách', 'Thành tiền (VNĐ)', 'Trạng thái', 'Ghi chú'].map(o).join(',')]
    .concat(dsDangHien.map(b => [b.k, b.ph, tenDV(b.s), dmy(b.d), b.g, b.a, b.st, b.note].map(o).join(',')));
  taiFile('luot-dat-cho-' + isoDate(new Date()) + '.csv', '\uFEFF' + dong.join('\r\n'), 'text/csv;charset=utf-8');
  toast('Đã xuất ' + dsDangHien.length + ' lượt đặt');
};

render();
