let num1 = document.querySelector("#num1")
let num2 = document.querySelector("#num2")
let result = document.querySelector("#result")

let add = document.querySelector("#add")
let subtract = document.querySelector("#subtract")
let divide = document.querySelector("#divide")

add.addEventListener("click", () => {

let n1 = Number(num1.value)
let n2 = Number(num2.value)

let sum = n1 + n2

result.innerText = n1 + " + " + n2 + " = " + sum

})

subtract.addEventListener("click", () => {

let n1 = Number(num1.value)
let n2 = Number(num2.value)

let sub = n1 - n2

result.innerText = n1 + " - " + n2 + " = " + sub

})

divide.addEventListener("click", () => {

let n1 = Number(num1.value)
let n2 = Number(num2.value)

let div = n1 / n2

result.innerText = n1 + " ÷ " + n2 + " = " + div

})