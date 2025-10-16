const prompt = require ("prompt-sync")()
let numbers = [];
let max = 0;
max = Number(max);
for(let j = 0; j<10; j++){
    let n = +prompt("Enter a number :");
    if(n===Number(n)){
        max += Number(n);
        numbers.push(Number(n));
    }else{
    j--
    }
}
console.log("la somme des nombres est : ",max);
console.log("la moyenne est : ",max/10);
