const prompt = require ("prompt-sync")()
let tableau = [];

for(let j = 0; j<8; j++){
    let n = +prompt("Enter a number :");
    if(n===Number(n)){
        tableau.push(Number(n));
    }else{
    j--
    }
}
let num = +prompt("Qu'il est le nbr que vous cherche : ");
let index = tableau.indexOf(num);
if(index == -1){
    console.log("cet nbr n'exist pas");
}else{
     console.log("la position de cet nbr est : ",index+1);
    }