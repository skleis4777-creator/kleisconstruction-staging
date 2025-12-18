(function(){
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if(!btn || !links) return;
  btn.addEventListener('click', () => {
    links.classList.toggle('mobile');
  });
})();
(function(){
  // Contact banner (?sent=1)
  const params = new URLSearchParams(window.location.search);
  const sent = params.get('sent');
  const el = document.getElementById('sentNotice');
  if(el && sent === '1') el.classList.add('show');
})();