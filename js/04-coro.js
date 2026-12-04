// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 - Preparo la variabile del coro con una stringa vuota.
  2 - Raccolgo i dati chiedendo una parola del coro e quante volte ripeterla.
  3 - Elaboro il ciclo che parte da 1 fino al numero scelto dal utente. Stampo in console una riga per volta numerata,
      e a ogni giro attacco anche la parola del coro (con uno spazio dopo).
  4 - Mostro con alert tutto il coro su una riga sola.
*/

// # Fase di preparazione
let choirString = "";

// # Fase di raccolta dati
const choirWord = prompt("Che parola vuoi gridare allo stadio?");
const numberOfWord = parseInt(prompt("Quante volte la vuoi ripetere?"));

// # Fase di elaborazione
for (let i = 1; i <= numberOfWord; i++) {
  console.log(`${i} · ${choirWord}`);
  choirString += choirWord + " ";
}

// # Fase di output
alert(choirString);