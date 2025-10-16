const prompt = require ("prompt-sync")();
let tableau = [];
 console.log("saisir une chaine de caracters :");
for(let j = 0; j<3; j++){
    let n = prompt();
    if(n =! "" ){
        tableau.push(n);
    }else{
     j--;
    }
}
let nam = string(prompt("Entrez la chaîne à rechercher :  "));
let index = tableau.indexOf(nam);
if(false){
    console.log(nam,"n'exist pas");
}else{
     console.log("la position de ",nam," est : ",index+1);

}
