let jay=()=>{

// alert("workingg...")

// alert("I am 'Sans' from "bhoapl" ") //showinig error 
//so for this - TEMPLATE LATERALS (``)


alert(`I am 'Sans' I am from "Bhopal"`)
//it has 3 uses ;- 
//1. it supports single quotes '' and double quotes "" 
//alert(`hello i am 'sid' and i am from "bhopal"`)

//2. multi line string

let te = `hello i am here

i live here and i work here 

`
// alert(te); 

//3. it supports html tags
let mydetails = `i am 
<b> sid </b> 
`
// document.write(mydetails); - par hame document.write use nhi krna hai - kyuki is se button par click krke - content toh aa jaata hai par baki saara content hta deta hai - toh we dont use 

//4th
 let myname = "bansal"
 let mycity = "bhopal"

//  console.log("hello " + myname + " and you are from " + my city); - this is usual way to write but sometime plus dont support everywhere so 
 
console.log(`hello <b> ${myname} </b> and you are from ${mycity}`); // - backtick ke andar JS use krna ho toh $ use krte hai 

}

let AddText= ()=>{

let okk= document.getElementById('show') //yahan hame us "P" tag ko "okk" maan lia - toh ab hame baar baar get element wala syntax  nhi uthana padega ham phr sirf "okk" ko uthayenge and and usme jo changes krne hai kr lenge jese inner.text ka kia 
// document.getElementsByClassName - isme saari classes leni padegi and phir for lops wala krna pdega one by one so we dont use this also 

let okk= document.querySelector('.show') // - isme ham tags, id and class sab le skte hai   
// - dot lgayenge for class, # lgayenge for id 
document.querySelectorAll // - isme all aa gya toh saare p tags aa jatyenge 


okk.innerText = "This Text is from JS" // .innerhtml bhi hai jo html ko support krti hai & .text - text ko support krti hai 

okk.style.color= "red" // yeh css krne ka tarika hai isme islye we generally avoid doing this from here ham isko html mien hi krte hai 

}

