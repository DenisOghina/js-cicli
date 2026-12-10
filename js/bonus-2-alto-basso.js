// Bonus 2 · Troppo alto, troppo basso
// La consegna è nel README, alla voce "Bonus 2 · Troppo alto, troppo basso".

/*
  STEPS
  1 - Preparo la variabile del numero intero da 1 a 100 (lo stampo in console solo per fare le prove),
      quella dei tentativi (parte da 0) e quella per il numero scritto dall'utente.
  2 - La raccolta dati avviene dentro il ciclo.
  3 - Chiedo all'utente di indovinare il numero.
      Incremento i tentativi di 1 (anche per le risposte non valide).
      Se l'utente non scrive un numero (o preme Annulla), stampo in console "Scrivi un numero da 1 a 100".
      Altrimenti se il numero è maggiore di quello segreto stampo "Troppo alto", altrimenti se minore stampo "Troppo basso".
      Il ciclo continua finché l'utente non indovina il numero.
  4 - Mostro con alert in quanti tentativi ha indovinato.
*/

// # Fase di preparazione
const number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let userNumber;

// # Fase di raccolta dati

// # Fase di elaborazione
do {
  userNumber = parseInt(prompt("Indovina il numero"));
  attempts++;
  if (isNaN(userNumber)) {
    console.log("Scrivi un numero da 1 a 100");
  } else if (userNumber > number) {
    console.log("Troppo alto");
  } else if (userNumber < number) {
    console.log("Troppo basso");
  }
} while (userNumber !== number);

// # Fase di output
alert(`Indovinato in ${attempts} tentativi!`);