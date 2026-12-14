// 1. Scrittura della funzione arrow hoFinito
const hoFinito = () => {
    console.log("lavoro completato!");
};

// 2. Scrittura della funzione arrow nonRiesco
const nonRiesco = () => {
    console.log("Non sono capace!");
};

// 3. Scrittura della funzione pippo(callback)
const pippo = (callback) => {
    // Stampa i numeri da 1 a 10
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
    // Esecuzione della funzione di callback passata
    callback();
};

// 4. Invocazione della funzione pippo passando le due callback
console.log("--- Esecuzione 1: hoFinito ---");
pippo(hoFinito);

console.log("\n--- Esecuzione 2: nonRiesco ---");
pippo(nonRiesco);
