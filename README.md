# Dog-Match 🐾 Razze Canine & Consigli di Addestramento

Una Single Page Web Application interattiva e interamente responsive che consente agli utenti di esplorare le caratteristiche delle razze canine e ricevere consigli pratici di addestramento. 

Questo progetto unisce lo sviluppo front-end (HTML5, CSS3, JavaScript Vanilla) con la mia passione ed esperienza sul campo come **Addestratore Cinofilo certificato ENCI**.

---

## 🚀 Caratteristiche Principali

### 1. 🔌 Integrazione API (The Dog API)
* Il sito effettua una chiamata asincrona (`fetch`) all'avvio verso il database pubblico **The Dog API** per recuperare la lista completa delle razze canine, comprese immagini, dati fisici (peso, altezza, aspettativa di vita) e tratti caratteriali.
* **Resilienza Offline / Fallback locale:** Nel caso in cui l'API esterna non sia raggiungibile o in assenza di rete, il codice JavaScript passa automaticamente a un database locale preimpostato contenente le razze più popolari, garantendo che l'applicazione rimanga funzionante e non si blocchi mai.

### 🏷️ 2. Traduzione Dinamica & Tag Carattere
* I temperamenti descritti in inglese dall'API vengono analizzati, suddivisi e tradotti automaticamente in italiano per essere visualizzati sotto forma di tag colorati.

### 👤 3. I Consigli dell'Addestratrice Giulia (Trainer Tips Engine)
* Il vero punto di forza logico del progetto: un "motore di consigli" scritto in JavaScript analizza le parole chiave del temperamento della razza selezionata (es. *active*, *independent*, *stubborn*, *gentle*) e genera in tempo reale dei consigli di addestramento ed educazione personalizzati firmati da me, basati su metodologie gentili e sul rinforzo positivo.

---

## 🛠️ Tecnologie Utilizzate
* **Struttura:** HTML5 semantico.
* **Layout & Stile:** CSS3 Custom con layout a griglia (CSS Grid) e Flexbox, design minimalista e moderno basato su una palette di colori caldi e organici (panna, terracotta e sabbia).
* **Tipografia:** Google Fonts (*Outfit* per i titoli geometrici e *Plus Jakarta Sans* per i testi descrittivi).
* **Logica:** JavaScript Vanilla (Chiamate API, gestione asincrona Promises, manipolazione del DOM ed elaborazione stringhe).

---

## 📂 Come Avviare il Progetto Localmente
Il progetto non richiede server di database o configurazioni backend complesse ed è eseguibile in locale:

1. Se utilizzi **Laragon**, puoi aprire direttamente il browser all'indirizzo:
   `http://localhost/dog_match/`
2. In alternativa, puoi semplicemente fare doppio clic sul file `index.html` per aprirlo all'istante su qualsiasi browser web (Chrome, Safari, Firefox, Edge).
