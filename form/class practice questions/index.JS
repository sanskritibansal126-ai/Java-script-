Text=()=>{


let text = document.querySelector("#text")

if (text.style.display == "block") {
    text.style.display = "none"
} 
else {
    text.style.display = "block"
}
 
}

// 
let arr = [10, 20, 30]

let max = arr[0]

for(let i = 0; i < arr.length; i++){
    
    if(arr[i] > max){
        max = arr[i]
    }

}

console.log("Largest number is:", max)
















