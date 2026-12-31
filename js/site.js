// Tab theo địa chỉ (#cartoons, #games...), đổi tiếng Việt/Anh, bấm thẻ thì phát video tại chỗ.
{
  const goc = document.documentElement;
  const trang = [...document.querySelectorAll('.trang')];
  const tenTab = document.querySelectorAll('[data-tab]');

  // Mở tab chứa mục có id trong địa chỉ. Địa chỉ không có trong trang thì về trang chủ.
  function mo() {
    const ma = location.hash.slice(1);
    const dich = document.getElementById(ma);
    const dangMo = trang.find(t => t.classList.contains('mo'));
    const chon = dich?.closest('.trang') || dangMo && dich && dangMo || trang[0];
    if (chon !== dangMo) document.querySelectorAll('.dang-phat').forEach(o => { o.previousElementSibling.hidden = false; o.remove(); });
    trang.forEach(t => t.classList.toggle('mo', t === chon));
    tenTab.forEach(a => a.dataset.tab === chon.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    datTen();
    if (dich && dich !== chon) dich.scrollIntoView();
    else scrollTo({ top: 0, behavior: 'instant' });
  }

  function datTen() {
    const a = document.querySelector('nav [aria-current]');
    const ten = a && a.dataset.tab !== 'trang-chu' ? a.innerText.trim() : '';
    document.title = ten ? ten + ' · Livilavo' : 'Livilavo';
  }

  // Tiếng: nhớ lựa chọn trên máy người xem
  function tieng(t) {
    goc.dataset.tieng = goc.lang = t;
    datTen();
  }
  let nho = null;
  try { nho = localStorage.getItem('livilavo-tieng'); } catch {}
  document.getElementById('doi-tieng').addEventListener('click', () => {
    const t = goc.dataset.tieng === 'en' ? 'vi' : 'en';
    tieng(t);
    try { localStorage.setItem('livilavo-tieng', t); } catch {}
  });

  // Phát tại chỗ. Khi trang nằm trong khung xem thử thì để link mở YouTube.
  if (self === top) document.addEventListener('click', e => {
    const a = e.target.closest('a[data-yt]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const ten = a.querySelector('.ten');
    const o = document.createElement('div');
    o.className = 'dang-phat';
    o.innerHTML = '<span class="hinh"><iframe allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></span>';
    const f = o.querySelector('iframe');
    f.title = ten.textContent;
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1';
    o.append(ten.cloneNode(true));
    a.hidden = true;
    a.after(o);
    f.focus();
  });

  addEventListener('hashchange', mo);
  tieng(nho === 'en' ? 'en' : 'vi');
  mo();
}
