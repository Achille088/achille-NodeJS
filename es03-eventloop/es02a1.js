// Definizione dei numeri di partenza
const num1 = 10;
const num2 = 2;

// 1. Scrittura delle 4 funzioni arrow
const somma = (a, b) => a + b;
const sottrazione = (a, b) => a - b;
const moltiplicazione = (a, b) => a * b;
const divisione = (a, b) => a / b;

// 2. Assegnazione delle funzioni agli elementi di un array
const operazioni = [somma, sottrazione, moltiplicazione, divisione];

// 3. Esecuzione tramite ciclo for
console.log(`Esecuzione operazioni tra ${num1} e ${num2}:`);
for (let i = 0; i < operazioni.length; i++) {
    let risultato = operazioni[i](num1, num2);
    console.log(`Risultato operazione ${i + 1}: ${risultato}`);
}
