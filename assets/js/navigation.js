/* Shared enhancements; each page retains its original content and interactions. */
(() => {
  'use strict';
  const routes = {botox:'/treatments/botox.html', filler:'/treatments/filler.html', skin_booster:'/treatments/skin-booster.html', meso:'/treatments/mesotherapy.html', biostim:'/treatments/biostimulation.html', prp:'/treatments/prp-prf.html'};
  window.treatmentRoutes = routes;
  window.switchTreatment = key => { if (routes[key]) location.assign(routes[key]); };
  const menu = document.getElementById('mobile-menu');
  const button = document.getElementById('mobile-menu-btn');
  function closeMenu() { menu?.classList.add('hidden'); button?.setAttribute('aria-expanded','false'); }
  if (menu && button) {
    button.setAttribute('aria-controls','mobile-menu');
    menu.querySelectorAll('a').forEach(a => { a.removeAttribute('onclick'); a.addEventListener('click',closeMenu); });
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !button.contains(e.target)) closeMenu(); });
    matchMedia('(min-width:1024px)').addEventListener('change',closeMenu);
  }
  function markNavigation() {
    document.querySelectorAll('header a, .tx-tab').forEach(a => {
      a.removeAttribute('aria-current');
      const url = new URL(a.href,location.href);
      const currentPath = location.pathname==='/'?'/index.html':location.pathname;
      const onTreatment = currentPath.startsWith('/treatments/');
      if ((url.pathname===currentPath && (!url.hash || url.hash===(location.hash||'#hero'))) || (onTreatment && url.pathname==='/index.html' && url.hash==='#services')) {
        a.setAttribute('aria-current',url.hash?'location':'page');
      }
    });
  }
  markNavigation(); window.addEventListener('hashchange',markNavigation); window.addEventListener('pageshow',markNavigation);
  // Let normal anchor navigation manage URL hashes and browser history.
  document.querySelectorAll('a[href]').forEach(a => {
    const u = new URL(a.href,location.href);
    if(u.origin===location.origin && u.hash && (u.pathname===location.pathname || (location.pathname==='/'&&u.pathname==='/index.html'))) {
      a.addEventListener('click', e => {
        if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
        const target=document.getElementById(decodeURIComponent(u.hash.slice(1)));
        if(target){e.preventDefault();if(location.hash!==u.hash)history.pushState(null,'',u.hash);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});markNavigation();}
      });
    }
  });
  const placeholders=document.querySelectorAll('[data-placeholder]');
  if(placeholders.length){
    const notice=document.createElement('p'); notice.id='contact-placeholder'; notice.className='demo-notice';
    notice.textContent='Bản demo: Liên kết mạng xã hội, tài liệu pháp lý và một số mục ở chân trang chưa được xác minh. Vui lòng liên hệ phòng khám qua thông tin liên hệ có sẵn.';
    document.querySelector('body > footer')?.append(notice);
  }
  // The featured case's treatment link must follow the selected case.
  if(window.selectFeaturedCase){
    const original=window.selectFeaturedCase;
    window.selectFeaturedCase=function(key){ original(key);const link=document.querySelector('#feat-summary')?.closest('div.liquid-glass-strong')?.querySelector('a[href*="/treatments/"]') || [...document.querySelectorAll('a')].find(a=>a.textContent.includes('Xem liệu trình'));if(link)link.href=routes[{case1:'botox',case2:'skin_booster',case3:'prp'}[key]]; };
  }
  let opener;
  const modal=document.getElementById('info-modal');
  if(modal){
    const open=window.openDoctorModal, close=window.closeModal;
    window.openDoctorModal=function(...args){opener=document.activeElement;open(...args);const doctor=document.getElementById('bk-doctor');const option=[...doctor.options].find(o=>args[0].replace('Da liễu ','').includes(o.value));if(option)doctor.value=option.value;modal.querySelector('button').focus();};
    window.closeModal=function(){close();opener?.focus();};
    modal.addEventListener('click',e=>{if(e.target===modal)window.closeModal();});
    document.addEventListener('keydown',e=>{if(modal.classList.contains('hidden'))return;if(e.key==='Escape')window.closeModal();if(e.key==='Tab'){const nodes=[...modal.querySelectorAll('button,a[href]')];const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
})();
