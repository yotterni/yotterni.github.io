// The original figure links still work when JavaScript or dialog is unavailable.
if (document.querySelector('.plate') && typeof HTMLDialogElement !== 'undefined') {
  const box = document.createElement('dialog');
  box.setAttribute('aria-labelledby','figure-title');
  box.innerHTML = '<div class="tools"><strong id="figure-title"></strong><button type="button" class="scale" aria-pressed="false">Zoom in</button><button type="button" class="close" autofocus>Close ×</button></div><div class="viewport" tabindex="0"><img alt=""></div>';
  document.body.append(box);
  const viewport = box.querySelector('.viewport');
  const scale = box.querySelector('.scale');
  const img = box.querySelector('img');
  function zoom(active, x = .5, y = .5) {
    viewport.classList.toggle('zoom',active);
    scale.textContent = active ? 'Fit to window' : 'Zoom in';
    scale.setAttribute('aria-pressed',String(active));
    viewport.scrollLeft = active ? x*img.clientWidth - viewport.clientWidth/2 : 0;
    viewport.scrollTop = active ? y*img.clientHeight - viewport.clientHeight/2 : 0;
  }
  scale.onclick = () => zoom(!viewport.classList.contains('zoom'), .5, img.naturalHeight > img.naturalWidth ? 0 : .5);
  img.onclick = e => zoom(!viewport.classList.contains('zoom'),e.offsetX/img.width,e.offsetY/img.height);
  box.querySelector('.close').onclick = () => box.close();
  box.addEventListener('click', e => { if(e.target === box) box.close() });
  document.querySelectorAll('figure.plate a').forEach(anchor => {
    anchor.addEventListener('click',e => {
      if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey) return;
      e.preventDefault();
      const figure = anchor.closest('figure');
      img.alt=figure.querySelector('img').alt;
      img.src=anchor.href;
      box.querySelector('strong').textContent=figure.querySelector('b').textContent.replace(/\.$/,'');
      box.showModal();
      zoom(false);
    });
  });
}
