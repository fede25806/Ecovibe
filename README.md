# EcoVibe

EcoVibe è una web application e-commerce dimostrativa dedicata a prodotti e abitudini più sostenibili. Il progetto è stato realizzato da **Federico Rossi** con HTML, CSS e JavaScript puro, con particolare attenzione alla manipolazione del DOM e all'interattività.

## Funzionalità

- **Home**: presentazione del progetto e sezione "Quanta energia solare c'è oggi?" che usa la **Fetch API** per leggere il meteo in tempo reale da [Open-Meteo](https://open-meteo.com/) (temperatura, nuvolosità, ore di sole, indice UV) e genera un consiglio dinamico. Include stato di caricamento animato e gestione degli errori.
- **Prodotti**: catalogo generato dinamicamente da JavaScript, con ricerca, filtro per categoria, ordinamento per prezzo, reset dei filtri e pulsante "+" che aggiunge il prodotto al carrello.
- **Dettaglio prodotto**: pagina generata in base al parametro `?id=` dell'URL, con galleria immagini, form quantità con validazione (1–10) e FAQ apribili.
- **Carrello**: quantità modificabili, rimozione prodotti, subtotali, totale e checkout simulato. Il checkout richiede il login; l'ordine viene salvato nello storico.
- **Login**: login simulato con validazione dei campi, messaggi di errore per campo, pulsante mostra/nascondi password e stato salvato in `localStorage`.
- **Profilo**: contenuto diverso per utente ospite o connesso, statistiche (carrello e ordini), storico ordini, logout e form newsletter con validazione.
- **Stato utente in tutte le pagine**: quando l'utente è connesso il menu mostra "Ciao, Nome" e il pulsante "Esci"; il link al carrello mostra il numero di articoli.
- **Feedback all'utente**: messaggi di successo/errore e notifiche toast.
- **Invio simulato dei dati**: login, newsletter, aggiunta al carrello e ordini stampano i dati nella console del browser (`console.log`).
- **Design**: layout con Flexbox, responsive con media queries (1000px e 760px), animazioni CSS (comparsa, spinner di caricamento, toast, badge), supporto a `prefers-reduced-motion`.
- **Accessibilità e SEO**: HTML5 semantico, `aria-label`, `aria-live`, `aria-expanded`, focus visibile da tastiera e meta tag `description`, `keywords` e `author` in ogni pagina.

## Pagine

| Pagina | File |
| --- | --- |
| Home | `index.html` |
| Catalogo prodotti | `prodotti.html` |
| Dettaglio prodotto | `prodotto.html` |
| Carrello | `carrello.html` |
| Profilo utente | `profilo.html` |
| Login | `login.html` |

## Struttura

```text
EcoVibe-pages/
├── index.html
├── prodotti.html
├── prodotto.html
├── carrello.html
├── login.html
├── profilo.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── images/
```

`js/app.js` contiene il catalogo prodotti e le funzioni condivise (carrello, utente, ordini, menu, messaggi). Ogni pagina ha poi un proprio script per la logica specifica.

## Avvio

Apri il progetto con un server locale, ad esempio Live Server di Visual Studio Code:

1. Apri la cartella `EcoVibe-pages`.
2. Avvia Live Server su `index.html`.
3. Usa il menu per navigare tra Home, Prodotti, Carrello, Profilo e Login.

Per vedere i dati inviati dai form apri la console del browser (F12 → Console).

## Login demo

```text
Email: demo@ecovibe.it
Password: ecovibe
```

Il login è simulato nel browser e non utilizza un backend reale.
