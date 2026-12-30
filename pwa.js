(() => {
  'use strict';

  let deferredPrompt = null;
  let prompting = false;
  let installed = false;
  let returnFocus = null;
  const displayMode = typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)') : null;
  const isInstalledView = () => installed || (displayMode && displayMode.matches) || navigator.standalone === true;
  const secureHost = () => location.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const browser = () => {
    const agent = navigator.userAgent || '';
    if (/SamsungBrowser/i.test(agent)) return 'samsung';
    if (/CriOS|Chrome|Chromium|EdgA|EdgiOS/i.test(agent)) return 'chromium';
    if (/iPhone|iPad|iPod/i.test(agent)) return 'ios';
    return 'other';
  };

  function refresh() {
    const card = document.getElementById('install-card');
    if (!card) return;
    card.hidden = !!isInstalledView();
    const guide = document.getElementById('install-guide');
    const button = document.getElementById('install-game');
    if (!guide || !button || card.hidden) return;

    if (!secureHost()) {
      guide.textContent = 'Installation needs the HTTPS website. Downloaded HTML files are not installable apps.';
      button.textContent = 'How to install';
    } else if (deferredPrompt) {
      guide.textContent = 'Ready to install on this device. Tap below to open the browser installation prompt.';
      button.textContent = 'Install Price Drop Quest';
    } else if (browser() === 'samsung') {
      guide.textContent = 'Samsung Internet has not offered an automatic install prompt. Use its install icon or menu.';
      button.textContent = 'Show install steps';
    } else {
      guide.textContent = 'The browser has not offered an install prompt. See the steps for your browser.';
      button.textContent = 'Show install steps';
    }
    button.disabled = prompting;
  }

  function closeHelp() {
    const overlay = document.getElementById('install-overlay');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    if (returnFocus && typeof returnFocus.focus === 'function' && returnFocus.isConnected !== false) {
      returnFocus.focus();
    }
    returnFocus = null;
  }

  function openHelp() {
    const overlay = document.getElementById('install-overlay');
    const steps = document.getElementById('install-steps');
    const title = document.getElementById('install-dialog-title');
    const summary = document.getElementById('install-dialog-summary');
    const note = document.getElementById('install-dialog-note');
    if (!overlay || !steps || !title || !summary || !note) return;

    if (!secureHost()) {
      title.textContent = 'Open the hosted app first';
      summary.textContent = 'Browsers install secure hosted sites, not a downloaded HTML file.';
      steps.innerHTML = '<li>Open https://price-drop-quest.pages.dev in your browser.</li><li>Use its Install or Add to Home screen menu.</li>';
    } else if (browser() === 'samsung') {
      title.textContent = 'Install using Samsung Internet';
      summary.textContent = 'Samsung Internet controls the installation screen. This website cannot open that menu for you.';
      steps.innerHTML = '<li>Look for the app-install or + icon beside the address bar and tap it if present.</li><li>Choose Install or Apps screen, then confirm.</li><li>If there is no icon, open the browser menu (⋮ or ☰), choose Add page to, then Home screen or Apps screen, and confirm.</li>';
    } else if (browser() === 'ios') {
      title.textContent = 'Add Price Drop Quest to your Home Screen';
      summary.textContent = 'On iOS, websites cannot trigger the installation dialog directly.';
      steps.innerHTML = '<li>Open the Share menu in your browser.</li><li>Choose Add to Home Screen.</li><li>Confirm Add to create the app icon.</li>';
    } else if (browser() === 'chromium') {
      title.textContent = 'Install using your browser menu';
      summary.textContent = 'A one-tap install prompt is not available for this visit.';
      steps.innerHTML = '<li>Open the browser menu (⋮).</li><li>Choose Add to Home screen or Install app.</li><li>Confirm Install. If you only see a shortcut option, that is controlled by your browser.</li>';
    } else {
      title.textContent = 'Install Price Drop Quest';
      summary.textContent = 'This browser has not provided a direct installation prompt.';
      steps.innerHTML = '<li>Open the browser menu.</li><li>Look for Install app, Add to Home screen or Add page to.</li><li>Confirm the installation or home-screen shortcut.</li>';
    }
    note.textContent = 'Your game progress stays saved in this browser. Installing from another browser may use a separate save, so use the game backup/restore option if switching browsers.';
    returnFocus = document.activeElement;
    overlay.hidden = false;
    const closeButton = document.getElementById('install-help-close');
    if (closeButton && typeof closeButton.focus === 'function') closeButton.focus();
  }

  const overlay = document.getElementById('install-overlay');
  if (overlay) overlay.addEventListener('click', event => {
    if (event.target === overlay || (event.target.closest && event.target.closest('[data-pwa-close]'))) closeHelp();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeHelp();
  });

  window.addEventListener('beforeinstallprompt', event => {
    // Only the browser-provided event may open a native installation prompt.
    event.preventDefault();
    deferredPrompt = event;
    closeHelp();
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    closeHelp();
    refresh();
  });
  if (displayMode && typeof displayMode.addEventListener === 'function') {
    displayMode.addEventListener('change', refresh);
  }

  window.PriceDropPWA = {
    refresh,
    install() {
      if (isInstalledView() || prompting) return;
      if (!deferredPrompt) {
        openHelp();
        return;
      }

      // Call prompt() immediately inside the click gesture. Awaiting first may
      // cause the browser to reject it with a missing user-activation error.
      const prompt = deferredPrompt;
      deferredPrompt = null;
      prompting = true;
      let request;
      try {
        request = prompt.prompt();
      } catch (error) {
        prompting = false;
        refresh();
        openHelp();
        return;
      }
      refresh();
      Promise.resolve(request).then(() => {
        // Acceptance is not proof of installation; appinstalled is authoritative.
        // The browser may not offer another prompt during this visit.
      }).catch(() => {
        openHelp();
      }).finally(() => {
        prompting = false;
        refresh();
      });
    }
  };

  refresh();

  if ('serviceWorker' in navigator && secureHost()) {
    // Don't interrupt either quiz engine while an answer or round is in progress.
    let wasControlled = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const replacingExistingWorker = wasControlled;
      wasControlled = true;
      if (!replacingExistingWorker) return; // First-time installation.
      const screen = window.PriceDropTest?.view?.screen;
      const activeArcade = screen === 'studyArcade' && window.PDQArcade?.run && window.PDQArcade.run.mode !== 'done';
      const activeAssessment = screen === 'assessment' && ['cards','test','review'].includes(window.PDQAssessment?.run?.mode);
      if (screen !== 'question' && !activeArcade && !activeAssessment) {
        window.location.reload();
        return;
      }
      if (document.getElementById('pdq-update-prompt')) return;
      const prompt = document.createElement('aside');
      prompt.id = 'pdq-update-prompt';
      prompt.setAttribute('role','status');
      prompt.style.cssText = 'position:fixed;bottom:max(14px,env(safe-area-inset-bottom));left:14px;right:14px;max-width:460px;margin:auto;padding:14px;border:2px solid #8ffbd6;border-radius:14px;background:#171e37;color:white;box-shadow:0 8px 32px #0009;z-index:9999';
      const message = document.createElement('p');
      message.textContent = 'An update is ready. Finish or back up your current round before refreshing.';
      const button = document.createElement('button');
      button.textContent = 'Update app now';
      button.className = 'action primary';
      button.type = 'button';
      button.addEventListener('click', () => window.location.reload());
      prompt.append(message,button);
      document.body.appendChild(prompt);
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', {scope: './'}).then(registration => {
        // Browsers normally check on reopening; check again on app resume.
        const check = () => registration.update().catch(() => {});
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden) check();
        });
      }).catch(error => {
        console.warn('Offline installation not available:', error);
      });
    });
  }
})();
