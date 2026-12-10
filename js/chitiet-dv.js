/* Trang chi tiết dịch vụ dùng chung.
   Cách mở:  chi-tiet-dich-vu.html?id=bun-nuoc-leo     -> đúng mục đó
             chi-tiet-dich-vu.html?loai=an-uong        -> mục đầu tiên của lĩnh vực đó
   Dữ liệu nằm ở js/dichvu-data.js */
(function () {
    'use strict';
    var D = window.DICH_VU, app = document.getElementById('app');
    if (!D || !app) return;

    var esc = function (s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    var anh = function (f) { return '../assets/' + f; };
    var lien = function (m) { return 'chi-tiet-dich-vu.html?id=' + encodeURIComponent(m.id); };

    var q = new URLSearchParams(location.search);
    var muc = D.muc.filter(function (m) { return m.id === q.get('id'); })[0];
    if (!muc && D.loai[q.get('loai')]) muc = D.muc.filter(function (m) { return m.loai === q.get('loai'); })[0];
    if (!muc) muc = D.muc[0];

    var L = D.loai[muc.loai];
    var cungLoai = D.muc.filter(function (m) { return m.loai === muc.loai; });
    var laGoi = muc.loai === 'goi';

    var h = '';

    // đường dẫn
    h += '<nav class="crumb" aria-label="Đường dẫn"><a href="dich-vu.html">Dịch vụ</a> › <a href="dich-vu.html#' + L.anchor + '">' + esc(L.ten) + '</a> › <span>' + esc(muc.ten) + '</span></nav>';

    // chọn lĩnh vực
    h += '<div class="chips" role="tablist" aria-label="Lĩnh vực dịch vụ">';
    Object.keys(D.loai).forEach(function (k) {
        h += '<a class="chip' + (k === muc.loai ? ' on' : '') + '" href="chi-tiet-dich-vu.html?loai=' + k + '"' + (k === muc.loai ? ' aria-current="true"' : '') + '><span>' + D.loai[k].icon + '</span>' + esc(D.loai[k].ten) + '</a>';
    });
    h += '</div>';

    // phần đầu
    h += '<section class="top"><div class="pic"><img src="' + anh(muc.anh) + '" alt="' + esc(muc.ten) + '"></div><div class="info">' +
         '<span class="tag">' + L.icon + ' ' + esc(L.ten) + '</span><h1>' + esc(muc.ten) + '</h1><p class="lead">' + esc(muc.tomTat) + '</p>' +
         '<ul class="facts"><li><b>📍 Địa điểm</b><span>' + esc(muc.diaDiem) + '</span></li>' +
         '<li><b>💰 Giá</b><span class="price">' + esc(muc.gia) + '</span></li>' +
         (muc.thongTin || []).map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
         '<div class="cta"><a class="btn" href="lien-he.html">Liên hệ đặt dịch vụ</a><a class="btn out" href="dich-vu.html#' + L.anchor + '">← Về danh sách</a></div></div></section>';

    // nội dung
    h += '<div class="cols"><div>';
    h += '<div class="box"><h2>Giới thiệu</h2>' + (muc.moTa || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
    if (laGoi && muc.diemThamQuan) {
        h += '<div class="box"><h2>Hành trình – ' + esc(muc.thoiGian || '') + '</h2><ol class="stops">' + muc.diemThamQuan.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ol></div>';
    }
    if (muc.noiBat && muc.noiBat.length) {
        h += '<div class="box"><h2>Điểm nổi bật</h2><ul>' + muc.noiBat.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>';
    }
    if (muc.luuY && muc.luuY.length) {
        h += '<div class="box tip"><h2>💡 Lưu ý</h2><ul>' + muc.luuY.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>';
    }
    h += '</div><aside class="side"><div class="box"><h2>Cách đặt dịch vụ</h2><ol class="steps">' +
         '<li><i>1</i><span>Liên hệ hộ dân qua trang <a href="lien-he.html">Liên hệ</a>.</span></li>' +
         '<li><i>2</i><span>Thống nhất thời gian, số khách và mức giá.</span></li>' +
         '<li><i>3</i><span>Xác nhận và tận hưởng trải nghiệm tại địa phương.</span></li></ol></div></aside></div>';

    // các mục cùng lĩnh vực
    h += '<section class="related"><h2>' + L.icon + ' Các lựa chọn trong mục “' + esc(L.ten) + '”</h2><p class="sub">' + esc(L.mota) + ' – bấm vào để xem chi tiết từng mục.</p><div class="rgrid">' +
         cungLoai.map(function (m) {
             var now = m.id === muc.id;
             return '<a class="rcard' + (now ? ' now' : '') + '" href="' + lien(m) + '"' + (now ? ' aria-current="page"' : '') + '>' +
                    (now ? '<span class="now-badge">Đang xem</span>' : '') +
                    '<img src="' + anh(m.anh) + '" alt="' + esc(m.ten) + '" loading="lazy"><div class="b"><h3>' + esc(m.ten) + '</h3><p>' + esc(m.diaDiem) + ' · ' + esc(m.gia) + '</p></div></a>';
         }).join('') + '</div></section>';

    app.innerHTML = h;
    document.title = muc.ten + ' – Du lịch cộng đồng Trà Vinh';
})();
