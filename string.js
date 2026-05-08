function Raj(){

let mydetails = 'I am From Bhopal' // iski length 16 - 13 letters and space bhi count hogi 
console.log(mydetails.length); //variable lo jiski length check krni hai ya jo bhi check krna ho dot lgakr vo likh do 

let mydetails = 'IamFromBhopal'// 
console.log(mydetails.slice(2,12)); // index 0 se shurur hoga and 12 ke pehle wale letter tak lega - toh I zero count hoga and 12 L par khatam ho rha hai toh uske pehle wala is A toh M to A aayega ans. 

let myname = 'Sid'
console.log(myname.concat(myname));

let newstr = 'cybrom is in bhopal mp nagar' //console.log(newstr.replace('bhopal/gi', indore))
console.log(newstr.replace('bhopal', 'indore')); 

let newstr = 'cybrom is in bhopal mp bhopal nagar'
console.log(newstr.replaceAll('bhopal', 'indore'));  // dono bhopal change ho jayenge 
console.log(newstr.replace(/bhopal/g, 'indore')); // alternative approach of repace All [ g means global]

let newstr = 'cybrom is in Bhopal mp bhopal nagar'
// console.log(newstr.replace(/'bhopal/gi', 'indore')); //ab isme ek bhopal ka b capital hai ek bhopal k b small toh ham g ke sath i bhi use krenge [i means insesnitive] toh ab dono type ke bhopal change ho jayenge 

let text = "hello world";
console.log(text.toUpperCase());

let text = 'hellow world'
console.log(text.toLowerCase());

let text = '  Good Morning  '
console.log(text.trim().length); // ab isko use krne ke baad length puchenge kyuki trim kuch ese value nhi btata hai toh pehle trim krlo phir uski length dekh lo toh trim ke sath ham lenght methods use kr lenge dot ke sath
}


// ARRAY

['Apple', 'Mango', 312, true] //- kuch bhi use kr skte hai 

let mytext = ['App-le, M-ango, Ban-ana']
console.log(mytext.split('-')); //ab iske 4 letters banenge or ya hyphen ki jagah space wala bhi use hota hai 


console.log(mytext.split('-'));

