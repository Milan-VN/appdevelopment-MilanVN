// app.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      console.log('Service worker geregistreerd, scope:', reg.scope);
    } catch (err) {
      console.error('Service worker registratie mislukt:', err);
    }
  });
}

let installPrompt = null;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();          // standaard pop-up tegenhouden
  installPrompt = e;           // event bijhouden voor later
  installBtn.hidden = false;   // onze eigen knop tonen
});

installBtn.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  const { outcome } = await installPrompt.userChoice;
  console.log('Keuze gebruiker:', outcome); // 'accepted' of 'dismissed'
  installPrompt = null;
  installBtn.hidden = true;
});