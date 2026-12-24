# Piano di risparmio

Web app per gestire un piano di risparmio settimanale con entrate variabili (150–200 € a settimana).

- **Registro**: inserisci l'entrata di ogni settimana e, se vuoi, quanto risparmiare. Altrimenti viene usato il risparmio consigliato (20% della base + 80% dell'extra sopra il minimo).
- **Anni**: le settimane partono dalla prima settimana del 2027 e il conteggio riparte ogni anno; lo storico resta consultabile.
- **Carburante e telefono**: per ogni settimana puoi segnare quanto spendi; vedi totali dell'anno, media a settimana, peso sulle entrate e un grafico dedicato.
- **Previsione**: l'obiettivo resta fisso; la previsione a fine anno usa il ritmo delle ultime 4 settimane, con quanto serve a settimana per arrivarci e un semaforo.
- **Entrata miele 🍯**: un solo importo per anno (l'incasso totale del miele); la quota da risparmiare (80% di partenza) si somma al risparmio dell'anno.
- **Trimestri**: prospetto per trimestre con quota dell'obiettivo, esito, confronto col trimestre prima, pagella e grafico.
- **Barattoli, traguardi, calendario delle settimane, spese mese per mese e confronto con l'anno prima.**
- **Auto 🚗**: tagliando, assicurazione, bollo, gomme, revisione e guasti, con scadenze e avvisi; il carburante arriva dal Registro.
- **Grafici**: crescita del risparmio rispetto all'obiettivo, entrate per settimana, ripartizione del budget.
- **Impostazioni**: entrata minima e massima, percentuali, obiettivo annuo, spese essenziali.
- **Backup**: i dati restano nel browser del dispositivo; puoi scaricare un backup JSON, ripristinarlo o esportare un CSV.

È un singolo file `index.html`, senza dipendenze: basta aprirlo o pubblicarlo con GitHub Pages.

## Diario di bici

Nella cartella `bici/` c'è anche la web app *Diario di bici*: https://apiariomio.github.io/piano-risparmio/bici/
