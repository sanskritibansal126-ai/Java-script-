let mydata = [{ // array ka sign - [] and object ka sign {} -toh yeh array ke andar objects aate jayenge - i.e, k/a ARRAY OF OBJECTS 

name: "Sans",
age: 25,
city: "bpl"
} ,

{

name: "bb",
age: 26,
city: "indb"

} , 

{

name: "cc",
age: 20,
city: "kyn"

}] // ek array ke andar 3 objects aa gaye - now we will print this all three data - admin dashboard mien dikhate hai hena kitne users hai kahan se hai toh uske liye AOO bnaya - API nikal lia and yeh my data vahan dikhane ke liye print krna pdega. vahan bhi hame sirf mydata dekhne ko milaga anadar ki insights nhi my data ke andar lakhon ka data hai 

console.log(mydata [0]); // "Sans" wale object ka ans. aa jayega is se vo 0 count par hena
console.log(mydata [0].age); // is se 0 wale obj. ki age pta pad jayegi 
// // ab mujhe baar baar yeh 0,1,2,3 nhi likhna toh mien MAP ka use krugi which is substitute of Loop

mydata.map((e)=>{ // e is any variable over here 
    console.log(e); // is se teeno oobjects aa jayenge toh ab 0,1,2, nhi likhna pdega 
    
// })

console.log(e.name); // isme teeno ke names aa jayenge

// //==== ab ham div tag lenge html mein and query selector method se isliye krenge kyuki OBJECT jo hai vo console mein show hota hai frontend mien nhi so to show that data on frontened will do - 

let show = document.querySelector("#show")

mydata.map((e)=>{ 

show.innerHTML = e // ab isme name sirf CC ka aayega name kyuki neeche se read hoga and over ride krega toh  uske liye ab plus equal to kreneg +=

show.innerHTML+= e.name // toh saare names aa jayenge - plus krta jayega na vo so sans, bb & ccc teeno aa jayenge 

// ab hame yeh data proper alag alag tags mein dikhana hai toh ham JS ke andar HTML use krenge `` - backtick use krke and then HTML ke andar JS use kremge $ {} dollar use krke so, 

let show = document.querySelector("#show")

mydata.map((e)=>{

show.innerHTML+= `

// <h2> Name = ${e.name} </h2>
// <p> Age= ${e.age} </p>
// <P> City= ${e.city} </p>
`
})

// ab isko hame yahan html and uske andar JS use krke tags mein showw kr dia
// Ab is data ko mujhe 4 square boxes mien use krna hai grid form mien 

let show = document.querySelector("#show")

mydata.map((e)=>{

show.innerHTML+= `

<div id = "box">
<h2> Name = ${e.name} </h2>
<p> Age= ${e.age} </p>
<P> City= ${e.city} </p>
</div>

`
}) // same upr info img ka source bhi add krdo toh yahan e.img bhi kr denge toh img wala bhi aa jayega 

//  =======================================DATE========================== ;- 
let time = new Date()

console.log(time.getDate);
//  ab isko set interval se repeated mode par chla lo 

setInterval(()=>{
let time = new Date()

console.log(time.toLocaleString);
    
}) 
// and isko frontened par dikha doge to vo digital clock ho jaati hai toh change and update hoti rehti hai 