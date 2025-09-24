let competences = ["C1", "C2", "C3", "C5", "C2"];

function comptercode(competences, codechoise) {
    let g = 0;
    // باش نحول للحروف الكبيرة  toUpperCase

    for (let i = 0; i < competences.length; i++) {
        if (competences[i].toUpperCase() === codechoise.toUpperCase()) {
            g++;
        }
    }

    if (g === 0) {
        return codechoise + " n'existe pas!";
    } else {
        return codechoise + " se repete " + g + " fois";
    }
}

let codechoise = prompt("Entrer le code :");
alert(comptercode(competences, codechoise));
