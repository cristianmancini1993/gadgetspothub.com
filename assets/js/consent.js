// Cookie consent: Accept all / Reject all / Preferences (Google Consent Mode v2).
// The "denied" default is set inline in <head>, before the Google tag.
(function () {
  var KEY = 'df_cookie_consent';

  // [text, accept all, reject all, preferences, save, necessary, advertising, cookie policy, cookie settings]
  var T = {
    en: ['We use necessary storage to run the site and, only with your consent, Google Ads cookies to measure our ads.', 'Accept all', 'Reject all', 'Preferences', 'Save choices', 'Necessary (always on)', 'Advertising and measurement (Google Ads)', 'Cookie Policy', 'Cookie settings'],
    it: ['Usiamo strumenti necessari per il funzionamento del sito e, solo con il tuo consenso, cookie di Google Ads per misurare le nostre campagne.', 'Accetta tutti', 'Rifiuta tutti', 'Preferenze', 'Salva le scelte', 'Necessari (sempre attivi)', 'Pubblicità e misurazione (Google Ads)', 'Cookie Policy', 'Impostazioni cookie'],
    es: ['Usamos elementos necesarios para el funcionamiento del sitio y, solo con tu consentimiento, cookies de Google Ads para medir nuestros anuncios.', 'Aceptar todo', 'Rechazar todo', 'Preferencias', 'Guardar elección', 'Necesarias (siempre activas)', 'Publicidad y medición (Google Ads)', 'Política de cookies', 'Configurar cookies'],
    fr: ['Nous utilisons le stockage nécessaire au fonctionnement du site et, uniquement avec votre accord, des cookies Google Ads pour mesurer nos annonces.', 'Tout accepter', 'Tout refuser', 'Préférences', 'Enregistrer mes choix', 'Nécessaires (toujours actifs)', 'Publicité et mesure (Google Ads)', 'Politique de cookies', 'Paramètres des cookies'],
    de: ['Wir verwenden für den Betrieb der Website notwendige Speicherung und – nur mit Ihrer Einwilligung – Google-Ads-Cookies zur Messung unserer Anzeigen.', 'Alle akzeptieren', 'Alle ablehnen', 'Einstellungen', 'Auswahl speichern', 'Notwendig (immer aktiv)', 'Werbung und Messung (Google Ads)', 'Cookie-Richtlinie', 'Cookie-Einstellungen'],
    pt: ['Utilizamos armazenamento necessário ao funcionamento do site e, apenas com o seu consentimento, cookies do Google Ads para medir os nossos anúncios.', 'Aceitar tudo', 'Rejeitar tudo', 'Preferências', 'Guardar escolhas', 'Necessários (sempre ativos)', 'Publicidade e medição (Google Ads)', 'Política de cookies', 'Definições de cookies'],
    el: ['Χρησιμοποιούμε την απαραίτητη αποθήκευση για τη λειτουργία του ιστότοπου και, μόνο με τη συγκατάθεσή σας, cookies του Google Ads για τη μέτρηση των διαφημίσεών μας.', 'Αποδοχή όλων', 'Απόρριψη όλων', 'Προτιμήσεις', 'Αποθήκευση επιλογών', 'Απαραίτητα (πάντα ενεργά)', 'Διαφήμιση και μέτρηση (Google Ads)', 'Πολιτική cookies', 'Ρυθμίσεις cookies'],
    bg: ['Използваме необходимо съхранение за работата на сайта и само с ваше съгласие бисквитки на Google Ads за измерване на рекламите ни.', 'Приемане на всички', 'Отхвърляне на всички', 'Предпочитания', 'Запазване на избора', 'Необходими (винаги активни)', 'Реклама и измерване (Google Ads)', 'Политика за бисквитки', 'Настройки на бисквитките'],
    ro: ['Folosim stocarea necesară funcționării site-ului și, numai cu acordul dumneavoastră, cookie-uri Google Ads pentru măsurarea reclamelor.', 'Acceptă tot', 'Respinge tot', 'Preferințe', 'Salvează alegerile', 'Necesare (mereu active)', 'Publicitate și măsurare (Google Ads)', 'Politica de cookie-uri', 'Setări cookie'],
    cs: ['Používáme úložiště nezbytné pro fungování webu a pouze s vaším souhlasem soubory cookie Google Ads k měření reklam.', 'Přijmout vše', 'Odmítnout vše', 'Předvolby', 'Uložit volbu', 'Nezbytné (vždy aktivní)', 'Reklama a měření (Google Ads)', 'Zásady cookies', 'Nastavení cookies'],
    pl: ['Używamy pamięci niezbędnej do działania strony, a wyłącznie za Twoją zgodą także plików cookie Google Ads do pomiaru reklam.', 'Zaakceptuj wszystkie', 'Odrzuć wszystkie', 'Preferencje', 'Zapisz wybór', 'Niezbędne (zawsze aktywne)', 'Reklama i pomiar (Google Ads)', 'Polityka cookies', 'Ustawienia cookies'],
    et: ['Kasutame saidi toimimiseks vajalikku salvestust ja ainult teie nõusolekul Google Adsi küpsiseid reklaamide mõõtmiseks.', 'Nõustu kõigiga', 'Keeldu kõigist', 'Eelistused', 'Salvesta valik', 'Vajalikud (alati sees)', 'Reklaam ja mõõtmine (Google Ads)', 'Küpsiste poliitika', 'Küpsiste seaded'],
    lv: ['Mēs izmantojam vietnes darbībai nepieciešamo krātuvi un tikai ar jūsu piekrišanu Google Ads sīkdatnes reklāmu mērīšanai.', 'Pieņemt visas', 'Noraidīt visas', 'Iestatījumi', 'Saglabāt izvēli', 'Nepieciešamās (vienmēr aktīvas)', 'Reklāma un mērīšana (Google Ads)', 'Sīkdatņu politika', 'Sīkdatņu iestatījumi'],
    lt: ['Naudojame svetainės veikimui būtiną saugyklą ir tik su jūsų sutikimu „Google Ads“ slapukus reklamoms matuoti.', 'Priimti visus', 'Atmesti visus', 'Nuostatos', 'Išsaugoti pasirinkimą', 'Būtinieji (visada įjungti)', 'Reklama ir matavimas („Google Ads“)', 'Slapukų politika', 'Slapukų nustatymai'],
    hr: ['Koristimo pohranu nužnu za rad stranice i, samo uz vaš pristanak, Google Ads kolačiće za mjerenje oglasa.', 'Prihvati sve', 'Odbij sve', 'Postavke', 'Spremi odabir', 'Nužni (uvijek aktivni)', 'Oglašavanje i mjerenje (Google Ads)', 'Pravila o kolačićima', 'Postavke kolačića'],
    hu: ['Az oldal működéséhez szükséges tárolást használunk, és kizárólag az Ön hozzájárulásával Google Ads sütiket a hirdetéseink méréséhez.', 'Összes elfogadása', 'Összes elutasítása', 'Beállítások', 'Választás mentése', 'Szükséges (mindig aktív)', 'Hirdetés és mérés (Google Ads)', 'Cookie szabályzat', 'Süti beállítások'],
    sl: ['Uporabljamo shrambo, nujno za delovanje strani, in samo z vašim soglasjem piškotke Google Ads za merjenje oglasov.', 'Sprejmi vse', 'Zavrni vse', 'Nastavitve', 'Shrani izbiro', 'Nujni (vedno aktivni)', 'Oglaševanje in merjenje (Google Ads)', 'Politika piškotkov', 'Nastavitve piškotkov'],
    sk: ['Používame úložisko nevyhnutné na fungovanie stránky a iba s vaším súhlasom súbory cookie Google Ads na meranie reklám.', 'Prijať všetko', 'Odmietnuť všetko', 'Predvoľby', 'Uložiť výber', 'Nevyhnutné (vždy aktívne)', 'Reklama a meranie (Google Ads)', 'Zásady cookies', 'Nastavenia cookies']
  };

  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var t = T[lang] || T.en;
  var folder = { cs: 'cz', el: 'gr', sl: 'si', et: 'ee' }[lang] || (T[lang] ? lang : 'en');

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(granted) {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch (e) {}
    var v = granted ? 'granted' : 'denied';
    if (window.gtag) {
      window.gtag('consent', 'update', {
        ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v
      });
    }
    var box = document.getElementById('df-consent-banner');
    if (box) box.remove();
  }

  function button(label, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'background:#fff;color:#0f172a;border:0;padding:.6rem 1.1rem;border-radius:.375rem;cursor:pointer;font:700 .875rem/1.2 sans-serif;min-width:10rem';
    b.addEventListener('click', onClick);
    return b;
  }

  function open() {
    if (document.getElementById('df-consent-banner')) return;
    var box = document.createElement('div');
    box.id = 'df-consent-banner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', t[8]);
    box.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#0f172a;color:#fff;padding:1rem;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.75rem;font:400 .875rem/1.45 sans-serif;box-shadow:0 -4px 12px rgba(0,0,0,.2)';

    var text = document.createElement('p');
    text.style.cssText = 'margin:0;flex:1 1 100%;text-align:center;color:#fff';
    text.textContent = t[0] + ' ';
    var link = document.createElement('a');
    link.href = '/' + folder + '/cookie-policy.html';
    link.textContent = t[7];
    link.style.cssText = 'color:#86efac;text-decoration:underline';
    text.appendChild(link);

    var prefs = document.createElement('div');
    prefs.style.cssText = 'display:none;flex:1 1 100%;text-align:center';
    prefs.innerHTML = '<label style="display:block;margin:.25rem;color:#fff"><input type="checkbox" checked disabled> <span></span></label>' +
      '<label style="display:block;margin:.25rem;color:#fff"><input type="checkbox" id="df-consent-ads"> <span></span></label>';
    var spans = prefs.querySelectorAll('span');
    spans[0].textContent = t[5];
    spans[1].textContent = t[6];
    var ads = prefs.querySelector('#df-consent-ads');
    ads.checked = read() === 'granted';
    var saveBtn = button(t[4], function () { save(ads.checked); });
    prefs.appendChild(saveBtn);

    box.appendChild(text);
    box.appendChild(prefs);
    box.appendChild(button(t[1], function () { save(true); }));
    box.appendChild(button(t[2], function () { save(false); }));
    box.appendChild(button(t[3], function () {
      prefs.style.display = prefs.style.display === 'none' ? 'block' : 'none';
    }));
    document.body.appendChild(box);
  }

  function init() {
    var choice = read();
    if (choice !== 'granted' && choice !== 'denied') open();
    var footer = document.querySelector('footer');
    if (footer) {
      var again = document.createElement('button');
      again.type = 'button';
      again.textContent = t[8];
      again.style.cssText = 'display:block;margin:.75rem auto;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit';
      again.addEventListener('click', open);
      footer.appendChild(again);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
