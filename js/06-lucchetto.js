// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 - Preparo la variabile della combinazione corretta e quella della combinazione che inserirà l'utente.
  2 - La raccoltà dati avviene dentro il ciclo. 
  3 - Chiedo direttamente dentro il ciclo la combinazione al utente finchè non la indovina. Se è sbagliato stampo
      in console "Combinazione sbagliata, riprova".
  4 - Quando la combinazione è giusta mostro con alert "Lucchetto aperto!".
*/

// # Fase di preparazione
const combination = 482;
let userCombination;

// # Fase di raccolta dati

// # Fase di elaborazione
do {
  userCombination = parseInt(prompt("Inserisci combinazione"));
  if (userCombination !== combination) {
    console.log("Combinazione sbagliata, riprova");
  }
} while (userCombination !== combination);

// # Fase di output
alert("Lucchetto aperto!");