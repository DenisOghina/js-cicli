// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 - Preparo la variabile della password giusta, quella dei tentativi (parte da 3) e la password che scrive l'utente.
  2 - La raccolta dati avviene dentro il ciclo.
  3 - Elaboro il ciclo chiedendo all'utente di inserire la password e la confronto con quella giusta.
      Se è sbagliata diminuisco di 1 i tentativi rimasti e stampo in console "Password errata. Tentativi rimasti: ...".
      Il ciclo continua finché la password è sbagliata e i tentativi rimasti sono maggiori di 0.
  4 - Finito il ciclo, controllo perché è terminato:
      se la password inserita è quella giusta mostro con alert "Benvenuto",
      altrimenti mostro con alert "Bloccato".
*/

// # Fase di preparazione
const password = "segreta26";
let attempts = 3;
let userPassword;

// # Fase di raccolta dati

// # Fase di elaborazione
do {
    userPassword = prompt("Inserisci password");
    if (userPassword !== password) {
        attempts--;
        console.log(`Password errata. Tentativi rimasti: ${attempts}`);
    }
} while (userPassword !== password && attempts > 0);

// # Fase di output
if (userPassword === password) {
    alert("Benvenuto");
} else {
    alert("Bloccato");
}