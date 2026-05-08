function Ashiwini(){

let arr = ['Apple', 'Bnana', 'Mango']
console.log(arr[1]); //  array access krne ka way - ans. will bnana , zero likhoge toh apple aayega 

arr.pop() // mango hat jayega 
arr.pop()// do baar likhna padega if do remove krti hai 

arr.push(grapes) // grapes add ho jayega 

arr.shift() // apple remove krega

arr.unshift('Papaya', 'Pineapple') // do add krna hai toh do baar likh do us word ko unshift mien bhi and push mien bhi but jab remove krna ho toh do baar shift and pop array proper lena pdega 

console.log(arr);
}


function text (){

let Num1 = [4,7,6,5,1]

//SORT()

console.log(Num1.sort());

console.log(Num1.reverse());

console.log(Num1.sort()); //Yaha sort() numbers ko ascending order me arrange kar deta hai.

console.log(Num1.sort().reverse());

let fruits = ["Apple", "Mango", "Banana"]

console.log(fruits.join('-')); // join array ko string mien convert krta hai 

}

//ab na descending order ke liye na koi property nhi hai, isliye ham sort and reverse use krke descendig order laa skte hai 

function text(){

let text = 'Cybrom'

console.log(text.split('').reverse().join(''));

}

text();


//DOM - DOCUMENT OBJECT MODEL