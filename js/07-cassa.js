// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 - Preparo la variabile del singolo prezzo e dei due accumulatori: numero prodotti e totale da pagare.
  2 - La raccolda dati avviene dentro il ciclo.
  3 - Dentro il ciclo chiedo il prezzo di un prodotto finchè il cassiere non scrive 0.
      Se non è un numero o è negativo stampo in console "Prezzo non valido";
      se è maggiore di 0, sommo il prezzo al totale da pagare e aumento di 1 il numero dei prodotti.
  4 - Mostro con alert il totale dei prodotti e del prezzo.
*/

// # Fase di preparazione
let price;
let numberOfProducts = 0;
let totalPrice = 0;

// # Fase di raccolta dati

// # Fase di elaborazione
do {
  price = parseInt(prompt("Che prezzo ha questo prodotto?"));
  if (isNaN(price) || price < 0) {
    console.log("Prezzo non valido");
  } else if (price > 0) {
    totalPrice += price;
    numberOfProducts++;
  }
} while (price !== 0);

// # Fase di output
alert(`Prodotti: ${numberOfProducts} · Totale: ${totalPrice} €`);