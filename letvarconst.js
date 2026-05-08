function vishu(){

    alert('working')
}
// phir ab ham call nhi krenge is function ko kyuki vo hamnen onclick se html mien call kr lia

function mukul(){

    alert('mukul calling..')
}

// REDECALARTION
const a = 9
const a = 8
console.log(a);
// it will show error

// REASSIGNMENT
var a = 7 
a = 8 - allowed 

let b = 6
b = 7 - allowed 

const a = 8 
a = 9 - not allowed 
// kyuki yeh constatnt rehta hai 

// SCOPE

var a = 5

{

var a = 7 
console.log(a); //7

}

console.log(); //7 - var neeche wala upr wale ko override kr dega and 7 hi ans. aayega dono ka 


let a = 5

{

let a = 7 
console.log(a); //7

}

console.log(a); //5 yeh upr wale ko le lega and bracket wala uska ans. dega 

// HOSITING 

console.log(a);
var a = 5 // ans will be undefined cz of HOISTING - kyuki jitne bhi var ke variable top par jaa kar beth jaaye hai toh var a jayega bas not uski value 5 - 5 upr nhi jaywga 

console.log(a);
let a = 5 //  iska ans. error aayega kyuki HOISTING sirf var mien chalti hai 

