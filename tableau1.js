const prompt = require ("prompt-sync")()
let numbers = []
for(let j = 0; j<5; j++){
    let n = prompt("Enter a number :");
    numbers.push(n);
}
for(let i = 0; i<5; i++ ){
  console.log(numbers[i]);
}