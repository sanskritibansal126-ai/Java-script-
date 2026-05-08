let Login =()=>{

let Name = "Sans"
let Pass = "Sans123"

localStorage.setItem("username" , Name)
localStorage.setItem("userpass" , Pass)

location.reload()  // ab agar sans ki jagah koi or naam likhte jese sid or rid toh yeh location. reload apne aap hi usko update kr deti hai local stoarge par bhi and frontened par bhi 
}

let username= localStorage.getItem("username")
document.querySelector(#nameshow).innerHTML= Username // isko likhenge toh sirf local storage par change hogha frontend par nhi and isko  function ke andar ;olhte hai toh baar baar page refrsh krna pdega toh get the new data on frontened 


let logout=()=>{

    localStorage.removeItem("username") // ab logout krna hai toh pehle data remove kro 
    location.reload()
}

// ab jo form bnaya tha vahan local storage use krenge