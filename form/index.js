// name==- // esa hi sbko krna hai koi bhi cheez khali oth nhi honi chahiye 

validation = ()=>{

let Name = document.querySelector('#name').value.trim()
let Num = document.querySelector('#num').value.trim()
let Email = document.querySelector('#email').value.trim()
let Pass = document.querySelector('#pass').value.trim()
let Cpass = document.querySelector('#cpass').value.trim()


let Errname = document.querySelector('#errname')
let Errnum = document.querySelector('#errnum')
let Erremail = document.querySelector('#erremail')
let Errpass = document.querySelector('#errpass')
let Errcpass = document.querySelector('#errcpass')

if(Name==""){
   Errname.innerHTML="Please enter name" // inner.html likhte hai kyuki 
return false  
}
   
if(Num==""){
   Errnum.innerHTML="Please enter number"
return false  
}

if(Email==""){
   Erremail.innerHTML="Please enter email"
return false  
}

if(Pass==""){
   Errpass.innerHTML="Please enter password"
return false  
}

if(Cpass==""){
   ErrCpass.innerHTML="Please enter Cpass"
return false  // page ko refresh se rokne keliye 
}



// 1. 1 - not operator - no. jo ho vo 10 hi ho ;- ! - yeh exclamation mark ko not bolte hai - toh ham yeh not lga denge is equal to ke sath so 10 ke brarabar nhi hua toh error aayega - na bda na chota. - yeh shuru mien lgta hai na ki aakhiri mien
// 2. isNaN - is not a number methods - check your string if alphabets hue toh true hoga and no. hue toh false hoga 
//3. includes method - string ki method hai - aapne jo string di hai or isme aap jo word doge agr vo usme hoga toh true kregi otherwise false kregi 
//4. match method - ask for the regular expression which is = /[]/ - is square box ke andar jo likha hai inme se koi hoga tohi vo true kregi 

if(Num.length!=10){
Errnum.innerHTML = "Please enter 10 digits number only"
return false
}

else if(isNaN(Num)){  
Errnum.innerHTML = "Please Enter Number Only"
return false
}

if (!(Email.includes('@') && Email.includes('.com') )){
Erremail.innerHTML = "Please Enter valid Email "
return false
}

if (
!(
Pass.match(/[0-9]/) &&
Pass.match(/[@#$%]/) &&
Pass.match(/[A-Z]/) &&
Pass.match(/[a-z]/)
)
) {
Errpass.innerHTML = "Please Enter Strong Password"
return false
}

if ((cpass !== Pass)) {
errcpass.innerHTML = "Password and Confirm Password do not match"
return false
}

if (cpass !== Pass) {
errcpass.innerHTML = "Password and Confirm Password do not match"
cpassInput.value = ""   // confirm password blank ho jayega
return false
}  // yeh abhi hua nhi hai 




localStorage.setItem("username", Name)
localStorage.setItem("usernum", Num)
localStorage.setItem("useremail", Email)
localStorage.setItem("userpass", Pass)

location.href= "login.html"

return false 

}

let Login=()=>{

let Loginname= document.querySelector(#loginname).value.trim()
let LocalPass= document.querySelector(#loginpass).value.trim()

let LocalName= localStorage.getItem("username")
let LocalPass= localStorage.getItem("userpass")

if(Loginname==LocalName && Loginpass==LocalPass){

alert ("Login Success")
location.href=""
return false 
}
}
