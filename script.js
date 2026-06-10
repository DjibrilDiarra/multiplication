function genererTable() {
    let nombre = document.getElementById("nombre").value;
    let resultat = document.getElementById("resultat");

    if (nombre === "") {
        resultat.innerHTML = "Veuillez entrer un nombre.";
        return;
    }

    let table = "";

    for (let i = 1; i <= 10; i++) {
        table += `${nombre} × ${i} = ${nombre * i}<br>`;
    }

    resultat.innerHTML = table;
}