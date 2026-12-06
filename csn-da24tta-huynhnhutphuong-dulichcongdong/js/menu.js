// Đóng/mở menu trên điện thoại (nút ☰)

function toggleMenu(mo) {
    var menu = document.querySelector('.menu');
    if (!menu) return;

    // không truyền gì thì đảo trạng thái, truyền true/false thì ép theo đó
    var dangMo = (typeof mo === 'boolean') ? mo : !menu.classList.contains('open');
    menu.classList.toggle('open', dangMo);

    var nut = menu.querySelector('.menu-btn');
    if (nut) {
        nut.textContent = dangMo ? '✕' : '☰';
        nut.setAttribute('aria-label', dangMo ? 'Đóng menu' : 'Mở menu');
    }
}

// bấm vào link hoặc bấm ra ngoài thì đóng menu
document.addEventListener('click', function (e) {
    var menu = document.querySelector('.menu');
    if (!menu || !menu.classList.contains('open')) return;
    if (e.target.closest('.menu-links a') || !menu.contains(e.target)) {
        toggleMenu(false);
    }
});

// bấm Esc cũng đóng
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') toggleMenu(false);
});

// kéo rộng màn hình ra thì tự đóng
window.addEventListener('resize', function () {
    if (window.innerWidth > 1200) toggleMenu(false);
});
