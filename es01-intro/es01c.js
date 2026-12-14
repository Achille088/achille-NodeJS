// Recupera gli argomenti passati da riga di comando
const args = process.argv.slice(2);

// Verifica che ci siano esattamente 3 argomenti: [numero1, operazione, numero2]
if (args.length !== 3) {
  console.log('Uso corretto: node calc.js <numero1> <operazione> <numero2>');
  console.log('Esempio: node calc.js 5 add 3');
  console.log('Operazioni supportate: add, sub, mul, div');
  process.exit(1);
}

const num1 = parseFloat(args[0]);
const op = args[1].toLowerCase();
const num2 = parseFloat(args[2]);

// Controllo validità dei numeri
if (isNaN(num1) || isNaN(num2)) {
  console.error('Errore: Inserisci numeri validi.');
  process.exit(1);
}

let result;

switch (op) {
  case 'add':
  case '+':
    result = num1 + num2;
    break;
  case 'sub':
  case '-':
    result = num1 - num2;
    break;
  case 'mul':
  case '*':
    result = num1 * num2;
    break;
  case 'div':
  case '/':
    if (num2 === 0) {
      console.error('Errore: Impossibile dividere per zero.');
      process.exit(1);
    }
    result = num1 / num2;
    break;
  default:
    console.error(`Errore: Operazione '${op}' non riconosciuta.`);
    console.log('Usa: add (+), sub (-), mul (*), div (/)');
    process.exit(1);
}

console.log(`Risultato: ${result}`);
