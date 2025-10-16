const prompt = require ("prompt-sync")();
let nomb = [];
console.log("Enter a number :");
for(let j = 0 ; j<nomb.length+2 ; j++){
    let n = prompt();
    if(n = " "){
        break;
    }else{
        n = Number(n)
        if(n == NaN){
            
        }else{
             nomb.push(n);
        }
       
        
    }
   
}