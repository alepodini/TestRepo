function verifica() {
    let a = document.getElementById("eta").value;
    if (a > 17) {
        document.getElementById("risultato").textContent = "Va bene";
    } else {
        document.getElementById("risultato").textContent = "và cagar";
    }
    
}