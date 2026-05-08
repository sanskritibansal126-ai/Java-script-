function Jeet(){

console.log('My name is Jeet');

}

function Raj(){
console.log("Raj Working");
}

function sanskriti(){
    console.log("sanskriti typing");
}

// sanskriti()
// Raj()
// Jeet() 

// function dene ke baad function call bhi krna pdhta hai () ese hamne function call kia phir last mein and jo last mien function kia hoga toh call krna neeche se shuru krenge

// now will learn user kese check krega ;- 

function kuchbhi(){
    
var username = prompt('enter your name')

alert('username')

}

// kuchbhi ()


function name(){

var username = prompt(' what is your name')
alert('hello' + username)
// is se name print hokr aayega hmara 

}


function finalname(){

var username = prompt('what is your first name')
var username = prompt('what is your last name')
alert(firstname)

}

// finalname()
// lets just say tumhe user se do baar input lena - ek name ka ek age ka toh ek alert name ka dogi and ek age ka - do prompts dekr

function number(){

var first = parseInt(prompt('enter nummber one')) // isko string mien likha hai toh answer 12 aayega na ki 3 
var second = prompt('enter number two')

// parseInt(), parseFloat(), Number () - strings ko numbers mien change krne ka toh that 2+3 23 na aayega 5 aaye 
// parseInt integer value ko leta hai points value ko ignore kr deta hai 
// decimal ke liye ParseFloat use hota hai 
// numbers points value and decimal value dono ko convert kr deta hai 

alert (first + Number(second))

}

// number ()


function Bansal(){

if(condition){

//on true code will run

}

else if(condition){

    //this will run after 1st run 
}


else {

   //on false code will run 
}
// Bansal()
}



function voting(){

var age = prompt('what is your age')
if (age>=18) {
    alert ('you can vote')
}
else{
    alert('you cant')

}

var numbertype = prompt('types')
if (numbertype %2 ==0 ) {
    alert('show even number')
}
else{
    alert('show odd number')
}
}
// voting()




function numberType() {

    var number = prompt("Enter a number");

    if (number > 0) {
        alert("Positive number");
    }
    else if (number < 0) {
        alert("Negative number");
    }
    else {
        alert("Number is Zero");
    }

}

// numberType();

function maxNumber(){
var num1 = prompt('first num')
var num2 = prompt('second num')
var num3 = prompt('third num')

if (num1 > num2 && num1 > num3) {
    alert('first number is maximum')
    
}
else if (num2 > num1 && num2> num3) {
    alert('second  number is maximum')
    
}
else{
alert('third number is maximum')
}

}
maxNumber()

// FOR LOOP

function ten(){
for(var i=1 ; i<=10 ; i++) {

    console.log(i)
}

}
// ten()

//CALCULATE SUM OF SUM OF 1 TO 5
function five(){
// let sum = 0; 
for (let i =1; i<=5; i++ ){
// sum = sum + i;  //sum = 0+1 = 1 then sum + 1 that mean 1 + 1 = 2, then 2+1 = 3, 3+ 3 = 6, [ basically hame i++ krna hai which is not greater than five but phir uski sum mwin bhi plus krna hai toh ese 15 aa rha hai ] 
console.log('sum = ', sum);
}

}

five()

// CALCULATE SUM OF 1 TO N NUMBERS 
let sum = 0;
let n = 6;
for (let i = 1; i<=6; i++){
sum = sum +i; 
}

console.log('sum=', sum);

function okk(){

for(var i=1; i<= num ; i++)

    console.log(i);

}
// okk()

function reverse(){

for(var i=10 ; i>=1 ; i--) {

    console.log(i);
    
}

}
// reverse()

function hundred(){
for (var i=0 ; i<=100 ; i++ ) {
   console.log('i'); 
}
    
}
hundred()