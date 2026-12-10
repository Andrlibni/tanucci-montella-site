# Sito web — Tanucci, Montella & Partners

Questa cartella contiene tutto il sito. Non serve installare programmi
particolari: sono semplici file che qualsiasi browser sa aprire.

---

## 1. Cosa c'è nella cartella

| File o cartella | A cosa serve |
|---|---|
| `index.html` | La pagina principale con tutte le sezioni |
| `privacy.html` | Informativa privacy e cookie |
| `grazie.html` | Pagina mostrata dopo l'invio del modulo |
| `404.html` | Pagina "non trovata" |
| `news/articolo-esempio.html` | Articolo modello da duplicare per le news |
| `css/style.css` | L'aspetto grafico: **colori e caratteri sono in alto** |
| `js/main.js` | Piccole funzioni: menu su telefono, animazioni, modulo |
| `images/` | Immagini, logo e icona del sito |
| `fonts/` | I caratteri tipografici (Fraunces e Manrope) |
| `en/` | Spazio pronto per la futura versione inglese |
| `sitemap.xml`, `robots.txt` | File per Google |
| `netlify.toml` | Impostazioni per Netlify (non va toccato) |

---

## 2. Vedere il sito sul tuo computer

**Il modo più semplice:** apri la cartella e fai doppio clic su `index.html`.
Il sito si apre nel browser. Il modulo di contatto funziona solo
quando il sito è online.

**Il modo più fedele** (consigliato prima di pubblicare), se sul computer è
installato Python (sul Mac c'è quasi sempre):

1. Apri il **Terminale** (Mac: cerca "Terminale" con Spotlight; Windows: cerca "Prompt dei comandi").
2. Scrivi `cd ` (con lo spazio), trascina la cartella del sito dentro la finestra e premi Invio.
3. Scrivi questo comando e premi Invio:

   ```bash
   python3 -m http.server 8000
   ```

4. Apri il browser e vai su **http://localhost:8000**
5. Per spegnerlo, torna nel Terminale e premi `Ctrl` + `C`.

---

## 3. Pubblicare il sito online

### Opzione A — Netlify (la più semplice, consigliata)
Il modulo di contatto funziona subito, senza configurazioni.

1. Vai su **https://app.netlify.com** e crea un account gratuito.
2. Nel menu scegli **Add new site → Deploy manually**.
3. **Trascina l'intera cartella del sito** nel riquadro.
4. Dopo pochi secondi il sito è online con un indirizzo provvisorio (es. `nome-casuale.netlify.app`).
5. Per usare il tuo dominio: **Domain settings → Add a custom domain** e segui le istruzioni.
6. Le richieste arrivate dal modulo le trovi in **Forms**. Per riceverle via email:
   **Site configuration → Notifications → Emails and webhooks → Form submission notifications**
   e inserisci l'indirizzo dello studio.

Per aggiornare il sito: modifica i file e trascina di nuovo la cartella in **Deploys**.

### Opzione B — Vercel
1. Crea un account su **https://vercel.com**.
2. Carica la cartella (oppure collegala da GitHub) e conferma: non serve cambiare impostazioni.
3. ⚠️ Su Vercel il modulo **non** invia messaggi da solo. Crea un modulo gratuito su
   **https://formspree.io**, copia l'indirizzo che ti dà (es. `https://formspree.io/f/abcd1234`)
   e in `index.html` sostituisci `action="grazie.html"` con quell'indirizzo.

### Opzione C — GitHub Pages
1. Crea un account su **https://github.com** e un nuovo "repository" pubblico.
2. Usa **Add file → Upload files** e carica tutti i file della cartella.
3. Vai su **Settings → Pages**, in "Branch" scegli `main` e salva.
4. Dopo un minuto il sito è online. Per il modulo vale la stessa nota di Vercel (Formspree).

---

## 4. Prima di pubblicare: cose da sostituire

Nei file ci sono **dati di esempio** da cambiare con quelli reali.
Il modo più rapido è usare "Trova e sostituisci" di un editor di testo
(consigliato: **Visual Studio Code**, gratuito) su tutta la cartella.

| Cerca | Sostituisci con |
|---|---|
| `www.tanuccimontella.it` | il dominio reale dello studio |
| `info@tanuccimontella.it` | l'email reale |
| `+39 02 0000 0000` e `+390200000000` | il telefono reale (il secondo è senza spazi) |
| `Via Esempio 1`, `20100`, `Milano` | l'indirizzo reale |
| `00000000000` | la Partita IVA |
| `Nome Cognome` (le altre due persone del team) | i nomi del team |

Inoltre:

- **Numeri in evidenza** (20+, 150+, 48h…): in `index.html`, cerca "Numeri". Usa solo dati veri.
- **Testimonianze**: quelle presenti sono **testi di esempio**. Vanno sostituite con
  testimonianze reali, autorizzate per iscritto dai clienti, oppure la sezione va tolta.
- **Loghi clienti**: sono loghi inventati. Sostituisci i file `images/cliente-1.svg` … `cliente-6.svg`
  con i loghi reali (solo con il consenso dei clienti), oppure togli la sezione.
- **Foto**: le foto di apertura, "Chi siamo" e news provengono da Unsplash (licenza gratuita,
  uso commerciale consentito, citazione non obbligatoria) e sono state leggermente schiarite
  per accordarle alla palette. Le immagini del team sono sagome segnaposto: vanno sostituite
  con le vostre foto. In generale le immagini sono segnaposto. Puoi sostituirle con foto vere
  mantenendo lo stesso nome del file, oppure cambiando il nome nell'HTML
  (es. `images/team-1.svg` → `images/team-1.jpg`). Formato consigliato: JPG o WebP,
  larghezza massima circa 1600 pixel, peso sotto i 300 KB.
- **Link LinkedIn**: in fondo a `index.html` sostituisci `https://www.linkedin.com/` con la pagina dello studio.
- **Privacy**: il testo in `privacy.html` è una base: va verificato dallo studio.

---

## 5. Cambiare colori e caratteri

Apri `css/style.css`: in alto c'è la sezione **VARIABILI DI DESIGN**. Ad esempio:

```css
--color-primary: #2F4A5A;   /* blu fiordo, il colore principale */
--color-bg:      #F7F5F0;   /* sfondo sabbia */
```

Cambia il codice colore, salva e ricarica la pagina. Per passare dall'accento
**verde salvia** alla **terracotta** ci sono già i valori pronti, scritti come
commento subito sotto: basta scambiarli.

---

## 6. Aggiungere una news

1. Duplica `news/articolo-esempio.html` e rinominalo (es. `news/nuovo-bando.html`, senza spazi né accenti).
2. Cambia titolo, descrizione, data, immagine e testo. Togli il riquadro "Questo è un articolo modello".
3. In `index.html`, nella sezione **NEWS**, aggiorna una delle tre card con il nuovo titolo e il link.
4. Aggiungi l'indirizzo in `sitemap.xml` (copia uno dei blocchi `<url>` esistenti).

---

## 7. Versione inglese

La struttura è già pronta: nel menu c'è il selettore "IT / EN" (EN per ora disattivato)
e nelle pagine ci sono le righe per Google già scritte, da attivare.
I passaggi sono spiegati in `en/README.md`.

---

## 8. Dopo la pubblicazione

- Registra il sito su **Google Search Console** (https://search.google.com/search-console)
  e invia l'indirizzo `https://tuodominio.it/sitemap.xml`.
- Controlla l'anteprima per i social su https://www.opengraph.xyz.
- Il sito non usa cookie di profilazione né statistiche esterne, quindi **non serve il banner cookie**.
  Se in futuro aggiungi Google Analytics, mappe o video incorporati, servirà un banner di consenso.
