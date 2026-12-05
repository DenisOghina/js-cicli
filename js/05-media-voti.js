// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 - Preparo la variabile della somma di tutti i voti e quella del messaggio finale.
  2 - Raccolgo i dati chiedendo il numero totale dei voti.
  3 - Elaboro prima la condizione per controllare se non è un numero oppure minore di 1 e imposto il messaggio finale
      "Nessun voto da calcolare". Altrimenti faccio partire un ciclo dal 1 fino al numero totale dei voti.
      A ogni giro chiedo un voto alla volta e lo aggiungo alla variabile della somma.
      Fuori dal ciclo calcolo la media dei voti con un decimale.
  4 - Mostro con alert il messaggio finale.
*/

// # Fase di preparazione
let sum = 0;
let finalMessage;

// # Fase di raccolta dati
const totalGrades = parseInt(prompt("Scrivi il numero totale dei voti"));

// # Fase di elaborazione
if (isNaN(totalGrades) || totalGrades < 1) {
  finalMessage = "Nessun voto da calcolare";
} else {
  for (let i = 1; i <= totalGrades; i++) {
    const singleGrade = parseInt(prompt(`Voto ${i} di ${totalGrades}`));
    sum += singleGrade;
  }
  const averageGrade = sum / totalGrades;
  finalMessage = `Media: ${averageGrade.toFixed(1)}`;
}

// # Fase di output
alert(finalMessage);