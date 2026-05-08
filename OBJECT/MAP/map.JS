

// MAP - Use in Array 

let mynum = [3,8,15,16,19,20]

let newarr= mynum.map((e)=>{ // map ke andar (e) - ye function lia - i.e., k/a CALL BACK FUNCTION - jo kisi ke parameter mein pass ho 
    // and MAP is higher order function - jo kisi ko leta hai apne andar parameter mein

return e*2 // mhi krana hai toh iski jagah hi console krdo ans. mil jayega par vo milag stringe mein ans. 

}
)

console.log(newarr);



// FILTER METHODS  - same like map methods, filter usme specification chahiye ki mujhe poora nhi sirf yhin dikhana hai  

let newfilter= mynum.filter((e)=>{

return e>10 // mujhe 10 se bade number hi do vo filter kr rha hai chaat kr de rha hai output 

})

   console.log(newfilter);
   
// EVEN NUMBERS SHOW KRNA HAI 

let arr = [1,2,3,4,5,6,7,8,9,10];

let evenNumbers = arr.filter(function(num){
    return num % 2 == 0;
});

console.log(evenNumbers); 
//not divided by 2 se odd no. dikh jayenge 

// forEach Loop  - same like above bas yeh return nhi krta, string mien print hota hai 

mynum.forEach((e)=>{

    console.log(e*2);
    
})