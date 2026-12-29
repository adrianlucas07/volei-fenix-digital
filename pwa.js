(() => {
  // O botão de instalação aparece somente nas áreas Digital e Desafios.
  // A página institucional principal e o jogo Fênix Arena ficam sem esse botão.
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const allowedPages = ['/digital', '/digital/index.html', '/digital/desafios.html'];
  if (!allowedPages.includes(path)) return;

  const installButton = document.createElement('button');
  installButton.type = 'button';
  installButton.className = 'pwa-install-button';
  installButton.textContent = '＋ Instalar aplicativo';
  installButton.setAttribute('aria-label', 'Instalar Vôlei Fênix Digital');
  Object.assign(installButton.style, {
    position: 'static', display: 'none', alignItems: 'center', justifyContent: 'center',
    border: '1px solid #f0d38e', borderRadius: '999px', padding: '10px 14px',
    background: '#d6ad58', color: '#080d17', font: '800 12px system-ui, sans-serif',
    boxShadow: 'none', cursor: 'pointer', whiteSpace: 'nowrap', margin: '6px 0',
    maxWidth: '100%', flex: '0 0 auto'
  });

  function mountButton() {
    if (!document.body || installButton.isConnected) return;
    const target = path === '/digital/desafios.html'
      ? document.querySelector('header.top')
      : document.querySelector('.hero-actions');
    if (target) {
      target.appendChild(installButton);
      if (path === '/digital/desafios.html') {
        target.style.flexWrap = 'wrap';
        target.style.alignItems = 'center';
        target.style.gap = '10px';
      }
    }
  }

  let deferredPrompt = null;
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('meta[name="theme-color"]')) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color'; meta.content = '#080d17'; document.head.appendChild(meta);
    }
    mountButton();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('/sw.js').catch(error => console.warn('Falha ao registrar o modo offline:', error));
    }
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      installButton.style.display = 'none';
    }
  });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); deferredPrompt = event;
    if (!window.matchMedia('(display-mode: standalone)').matches && !window.navigator.standalone) {
      installButton.style.display = 'inline-flex';
    }
  });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; installButton.style.display = 'none'; });
  installButton.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(isIOS
      ? 'Para instalar: toque em Compartilhar e depois em “Adicionar à Tela de Início”.'
      : 'Para instalar, abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”.');
  });
})();
