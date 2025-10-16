const prompt = require ("prompt-sync")();
let nombres = [];
let maxe ;
let min ;
 console.log("Enter a number :");
for(let j = 0; j<8; j++){
    let n = +prompt();
    maxe = j == 0 ? n :maxe;
    min = j == 0 ? n : min;
    if(n===Number(n)){
        nombres.push(Number(n));
        if(n>maxe){
            maxe = n;

            
        }else if(n<min){
            min = n
        }
    }else{
    j--
    }
}

    console.log("la valeur maximale est : ",maxe);
    console.log("la valeur minimale est : ",min);
