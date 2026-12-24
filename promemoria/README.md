# Turni / Cose da fare

Web app per appuntarsi le cose da fare: scrivi una frase («domani alle 9 dentista, avvisami 30 minuti prima») e l'app ricava giorno, ora, ripetizione, avviso e categoria.

- Gli avvisi passano dal calendario del telefono, con un file `.ics`.
- La lista resta nel browser del dispositivo (chiave `promemoria-v1`); si può scaricare e ripristinare un backup.
- Funziona anche senza rete. Il service worker tocca solo la propria cache, perché altre app usano lo stesso indirizzo.
- La vista Turni riproduce il calendario di Apiario@Turni. Legge i suoi dati dal browser (`apiario-plus-v2`) e non li modifica mai.
- Spesa: lista per reparto con i prodotti di casa (chiave `promemoria-spesa`).
- Bici: propone i giorni con ore libere dai turni, luce e meteo adatto (Open-Meteo).
