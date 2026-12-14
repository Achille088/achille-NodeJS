// 1. Creazione dell'array contenente le due funzioni anonime
const funzioni = [
    function() {
        console.log("lavoro completato!");
    },
    function() {
        console.log("Non sono capace!");
    }
];

// 2. Esecuzione tramite ciclo for
console.log("Inizio esecuzione array di funzioni:");
for (let i = 0; i < funzioni.length; i++) {
    // Invocazione della funzione corrente nell'array
    funzioni[i]();
}
