// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 - Preparo la variabile del numero massimo dei biglietti.
  2 - Raccolgo i dati chiedendo il prezzo del biglietto.
  3 - Elaboro il ciclo che parte da 1 fino a 10 e per ogni giro moltiplico il prezzo del biglietto per il contatore.
      Stampo in consolo ogni giro.
  4 - Nessun altro output finale.
*/

// # Fase di preparazione
const maxTickets = 10;

// # Fase di raccolta dati
const ticketPrice = parseInt(prompt("Quanto costa un biglietto?"));

// # Fase di elaborazione
for (let i = 1; i <= maxTickets; i++) {
  const totalPrice = ticketPrice * i;
  console.log(`Quantità ${i}: ${totalPrice} €`);
}

// # Fase di output