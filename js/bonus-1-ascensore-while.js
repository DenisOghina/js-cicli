// Bonus 1 · L'ascensore con while
// La consegna è nel README, alla voce "Bonus 1 · L'ascensore con while".

/*
  STEPS
  1 - Preparo la variabile del contatore (partendo da 0) e quella del messaggio finale.
  2 - Raccolgo i dati chiedendo che piano si vuole raggiungere.
  3 - Elaboro la condizione dove se l'utente non scrive un numero, o scrive un numero negativo,
      il messaggio finale è "Piano non valido". Altrimenti faccio partire il ciclo while, che continua finché il contatore
      è minore o uguale al piano scelto:
      stampo in console "Piano ..." con il valore del contatore;
      incremento il contatore di 1.
      Finito il ciclo, il messaggio finale è "Sei arrivato al piano ..." con il piano scelto.
  4 - Mostro con alert il messaggio finale.
*/

// # Fase di preparazione
let floors = 0;
let finalMessage;

// # Fase di raccolta dati
const userFloor = parseInt(prompt("Quale piano vuoi raggiungere?"));

// # Fase di elaborazione
if (isNaN(userFloor) || userFloor < 0) {
  finalMessage = "Piano non valido";
} else {
  while (floors <= userFloor) {
    console.log(`Piano ${floors}`);
    floors++;
  }
  finalMessage = `Sei arrivato al piano ${userFloor}`;
}

// # Fase di output
alert(finalMessage);
