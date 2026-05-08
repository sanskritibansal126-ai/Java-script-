let obj = {
myname: "Sans",
mycity : "Bhopal",

myage: function(){
console.log(this.mycity);
}
}

fruits : ["Apple", "Mango", "Bnana"]
console.log(obj.fruits [1]); //ans is mango 

console.log(obj.myname); // access way 
obj.myage = 27 //update
obj.myfees- 50000 //new add 
delete obj.mycity // delete

// DESTRUCTURE & SPREAD OPERATOR will use in REACT


// DESTRUCTURE

const person = {name: "sans", age: "25", city:"Bhoapl"}
const {name,age} = person
console.log(name); // output - name 
console.log(age); // output - age 

// SPREAD OPERATOR

const student1 = {name: "sans", age: 25}; 
const student2 = {city: "Bhopal", grade: "A"}; 
// combine obj using spread operator 
const combinedstudent= {...student1, ...student2}; 
console.log(combinedstudent); // output - {name:"Sans", age: 25, city: "Bhoapl". grade: "A"}


// FOR IN LOOP  use in object and for off - use in array

let newobj = {
    name: "Sans",
     age: 25,
     city : "Bhopal"
}

for (let keys in newjob){
console.log(keys);

console.log(newobj[keys]); // dynamic values ko access krne kr liye - ham [] in brackets ka usekrte hai 

}