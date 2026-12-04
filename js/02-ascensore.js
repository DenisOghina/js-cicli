// Traccia 02 · L'ascensore
// La consegna è nel README, alla voce "02 · L'ascensore".

/*
  STEPS
  1 - Preparo la variabile dei piani e quella del messaggio finale.
  2 - Raccolgo i dati chiedendo che piano si vuole raggiungere.
  3 - Elaboro la condizione dove se l'utente non scrive un numero, o scrive un numero negativo, mostro il messaggio "Piano non valido".
      Altrimenti elaboro il ciclo dei piani che avanzano stampando ogni piano.
  4 - Mostro con alert il messaggio finale "Sei arrivato al piano..."
*/

// # Fase di preparazione
const floors = 0;
let finalMessage;

// # Fase di raccolta dati
const userFloor = parseInt(prompt("Quale piano vuoi raggiungere?"));

// # Fase di elaborazione
if (isNaN(userFloor) || userFloor < floors) {
  finalMessage = "Piano non valido";
} else {
  for (let i = 0; i <= userFloor; i++) {
    console.log(`Piano ${i}`);
  }
  finalMessage = `Sei arrivato al piano ${userFloor}`;
}

// # Fase di output
alert(finalMessage);