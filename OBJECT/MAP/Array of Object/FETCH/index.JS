let GetData = async()=>{ // async use kia hai to mk fetchig syncronous

let api = "https://jsonplaceholder.typicode.com/posts" //api link taken from google 
let res = await fetch (api,{method:"GET"}) // res use krenge kyuki yeh abhi answer nhi deta reponse deta hai and isme fetch ki methods likhenge - "get, put, delete & post" in capital letters. and hame fetch yahan rokna hai toh await likhenge 
let Data = await res.json()  // yeh line bhi asyncronous hai iska data json mmien convert hoga toh  isko bhi rokna hai yahan par toh will write await here also 
console.log(Data);

}
// GetData() // array 100 will be the ans. that means it is correct status code 200 aata uska mtlb bhi accurate hota - 404 error is also the status code 

// ========================now showing on frontend ==================

let GetData = async()=>{ 

let api = "https://jsonplaceholder.typicode.com/posts"  // api lekr aaye
let res = await fetch (api, {method:  "GET"}) // response lia 
let Data = await res.json()  // usko json mien mien lia then 

let box = document.querySelector("#post") // id uthayi html se 

Data.map((e)=>{ // id par kaam kia usko frontend mein show krne ke liye 
    box.innerHTML+= ` <h2> ${e.title}</h2>
    <p> ${e.body}</p>
    `
})

}
// GetData()


// now is data ko table format mein show krenge 

let GetData = async()=>{ 

let api = "https://jsonplaceholder.typicode.com/posts"  
let res = await fetch (api, {method:  "GET"}) 
let Data = await res.json()   

let show = document.querySelector("#show") 

Data.map((e)=>{ 
    show.innerHTML+= ` 
<tr> 

<td> ${e.id} </td>
<td> ${e.title} </td>
<td> ${e.body} </td>

</tr>

    `
    // <tr> & <td> tags yahan isliye lenge kyuki data yahan hai jiko ham map kr rhe hain 
})

}
GetData()
