let competences=["C1", "C2" , "C3" , "C5" , "C2"];

function comptercode(tableau, codechoise){
    let g=0;
    for(let i=0 ; i<tableau.length ;i++ ){
        if(tableau[i].toUpperCase()===codechoise.toUpperCase()){
            g++;
        }
    }
    if(g===0){
        return codechoise + "n'existe pas!"
    }else{
        return codechoise + " se repet " + g + " fois."
    }
} let codechoise=prompt("enter code")
alert(comptercode(competences, codechoise));