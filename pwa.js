(() => {
  const installButton = document.createElement('button');
  installButton.type = 'button';
  installButton.className = 'pwa-install-button';
  installButton.textContent = '＋ Instalar aplicativo';
  installButton.setAttribute('aria-label', 'Instalar Vôlei Fênix Digital');
  Object.assign(installButton.style, {
    position: 'fixed', right: '16px', bottom: 'calc(16px + env(safe-area-inset-bottom))', zIndex: '9999',
    border: '1px solid #f0d38e', borderRadius: '999px',
    padding: '12px 17px', background: '#d6ad58', color: '#080d17',
    font: '800 13px system-ui, sans-serif', boxShadow: '0 8px 28px #0006',
    cursor: 'pointer', display: 'none'
  });
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('meta[name="theme-color"]')) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color'; meta.content = '#080d17';
      document.head.appendChild(meta);
    }
    document.body.appendChild(installButton);
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('/sw.js').catch(error => console.warn('Falha ao registrar o modo offline:', error));
    }
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) return;
    installButton.style.display = 'block';
  });

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    installButton.style.display = 'block';
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installButton.style.display = 'none';
  });
  installButton.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(isIOS
      ? 'Para instalar: toque em Compartilhar e depois em “Adicionar à Tela de Início”.'
      : 'Para instalar, abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”. Se a opção ainda não aparecer, atualize a página e tente novamente.');
  });
})();
