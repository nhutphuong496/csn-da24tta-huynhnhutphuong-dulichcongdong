/* Bấm vào ảnh ở trang chủ -> mở khung xem ảnh lớn + mô tả + nút xem chi tiết.
   Tự nhận các ảnh trong: .hero-image, .service-card, .destination-card.
   Muốn thêm ảnh khác: gắn class "zoomable" hoặc thuộc tính data-lb vào thẻ <img>.
   Có thể ghi đè nội dung bằng: data-title, data-desc, data-href, data-label. */
(function () {
    'use strict';

    var trongHtml = location.pathname.indexOf('/html/') !== -1;
    var goc = trongHtml ? '' : 'html/';          // đường dẫn tới các trang trong thư mục html
    var DEN = {
        dichvu: goc + 'dich-vu.html',
        diemden: goc + 'diem-den.html',
        gioithieu: goc + 'chitiet.html'
    };

    // mô tả thêm cho các ảnh (tra theo tên tiêu đề) - sửa tại đây nếu muốn
    var MOTA = {
        'Chùa Âng': 'Ngôi chùa Khmer cổ có kiến trúc độc đáo, nằm gần Ao Bà Om. Nơi du khách tìm hiểu văn hóa, tín ngưỡng của đồng bào Khmer.',
        'Cồn Chim': 'Khu du lịch sinh thái giữa sông nước, thích hợp đi xuồng, ngắm hệ sinh thái và trải nghiệm đời sống miệt vườn.',
        'Bảo tàng': 'Nơi giới thiệu đặc sản dừa sáp Cầu Kè và các sản phẩm chế biến từ dừa sáp.',
        'Ao Bà Om': 'Hồ nước xanh mát với hàng cây cổ thụ, là điểm dạo chơi và chụp ảnh quen thuộc ở Trà Vinh.',
        'Biển Ba Động': 'Bãi biển thoáng đãng, không khí trong lành, gần gũi với đời sống ngư dân địa phương.'
    };

    var ds = [], vt = 0, lb, anhLon, tag, tieuDe, moTa, hanhDong, dem, nutTruoc, nutSau, truocDo;

    function layThongTin(img) {
        var the = img.closest('.service-card, .destination-card, .hero-image');
        var d = { src: img.currentSrc || img.src, alt: img.alt || '' };
        var h3 = the && the.querySelector('h3');
        var p = the && the.querySelector('p');
        var loai = the && the.querySelector('.service-type');
        var link = the && the.querySelector('a[href]');
        var laDiemDen = the && the.classList.contains('destination-card');
        var laDichVu = the && the.classList.contains('service-card');

        d.title = img.dataset.title || (h3 ? h3.textContent.trim() : img.alt) || 'Du lịch cộng đồng Trà Vinh';
        d.desc = img.dataset.desc || MOTA[d.title] || (p ? p.textContent.replace(/\s+/g, ' ').trim()
                 : 'Khám phá vẻ đẹp và đời sống văn hóa của Trà Vinh.');
        d.tag = loai ? loai.textContent.trim() : laDiemDen ? 'Điểm đến' : laDichVu ? 'Dịch vụ' : 'Trà Vinh';
        d.href = img.dataset.href || (link ? link.getAttribute('href') : '') ||
                 (laDiemDen ? DEN.diemden : laDichVu ? DEN.dichvu : DEN.gioithieu);
        d.label = img.dataset.label || (laDiemDen ? 'Xem các điểm đến' : laDichVu ? (/chi-tiet-dich-vu/.test(d.href) ? 'Xem chi tiết' : 'Xem dịch vụ') : 'Tìm hiểu thêm');
        return d;
    }

    function dungKhung() {
        lb = document.createElement('div');
        lb.className = 'lb';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Xem ảnh');
        lb.innerHTML =
            '<div class="lb-box">' +
              '<button type="button" class="lb-close" aria-label="Đóng">×</button>' +
              '<div class="lb-img"><img alt="">' +
                '<button type="button" class="lb-nav lb-prev" aria-label="Ảnh trước">‹</button>' +
                '<button type="button" class="lb-nav lb-next" aria-label="Ảnh sau">›</button>' +
              '</div>' +
              '<div class="lb-info">' +
                '<span class="lb-tag"></span><h3></h3><p></p>' +
                '<div class="lb-actions"></div><div class="lb-count"></div>' +
              '</div>' +
            '</div>';
        document.body.appendChild(lb);
        anhLon = lb.querySelector('.lb-img img');
        tag = lb.querySelector('.lb-tag');
        tieuDe = lb.querySelector('h3');
        moTa = lb.querySelector('.lb-info p');
        hanhDong = lb.querySelector('.lb-actions');
        dem = lb.querySelector('.lb-count');
        nutTruoc = lb.querySelector('.lb-prev');
        nutSau = lb.querySelector('.lb-next');

        lb.addEventListener('click', function (e) { if (e.target === lb) dong(); });
        lb.querySelector('.lb-close').onclick = dong;
        nutTruoc.onclick = function () { hien(vt - 1); };
        nutSau.onclick = function () { hien(vt + 1); };
    }

    function hien(i) {
        if (!ds.length) return;
        vt = (i + ds.length) % ds.length;
        var d = layThongTin(ds[vt]);
        anhLon.src = d.src;
        anhLon.alt = d.alt;
        tag.textContent = d.tag;
        tieuDe.textContent = d.title;
        moTa.textContent = d.desc;
        hanhDong.innerHTML = '';
        var a = document.createElement('a');
        a.href = d.href; a.textContent = d.label + ' →';
        hanhDong.appendChild(a);
        var b = document.createElement('a');
        b.href = goc + 'lien-he.html'; b.className = 'alt'; b.textContent = 'Liên hệ đặt dịch vụ';
        hanhDong.appendChild(b);
        dem.textContent = 'Ảnh ' + (vt + 1) + '/' + ds.length;
        var nhieu = ds.length > 1;
        nutTruoc.style.display = nutSau.style.display = nhieu ? '' : 'none';
    }

    function mo(img) {
        if (!lb) dungKhung();
        truocDo = document.activeElement;
        hien(ds.indexOf(img));
        lb.classList.add('open');
        document.body.classList.add('lb-lock');
        lb.querySelector('.lb-close').focus();
    }

    function dong() {
        if (!lb) return;
        lb.classList.remove('open');
        document.body.classList.remove('lb-lock');
        if (truocDo && truocDo.focus) truocDo.focus();
    }

    function khoiTao() {
        ds = Array.prototype.slice.call(document.querySelectorAll(
            '.hero-image img, .service-card img, .destination-card img, img.zoomable, img[data-lb]'));
        ds.forEach(function (img) {
            img.classList.add('zoomable');
            img.tabIndex = 0;
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'Xem chi tiết: ' + (img.alt || 'ảnh'));
            img.addEventListener('click', function (e) { e.preventDefault(); mo(img); });
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mo(img); }
            });
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!lb || !lb.classList.contains('open')) return;
        if (e.key === 'Escape') dong();
        else if (e.key === 'ArrowLeft') hien(vt - 1);
        else if (e.key === 'ArrowRight') hien(vt + 1);
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiTao);
    else khoiTao();
})();
