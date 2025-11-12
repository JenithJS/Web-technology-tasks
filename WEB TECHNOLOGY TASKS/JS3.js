// //!09/07

// //! DOM

// function changetext() {
//   let h1tag = document.getElementById("demo");
//   h1tag.innerText = "welcome to jsp";
//   h1tag.style.color = "white";
//   h1tag.style.backgroundColor = "red";
// }

// let h1tag = document.getElementsByClassName("cls")[1];
// h1tag.style.color = "goldenrod";
// console.log(h1tag);

// let tagName = document.getElementsByTagName("h1");
// console.log(tagName);

// let h1 = document.querySelector("h1");
// h1.style.color = "hotpink";
// console.log(h1);

// let node = document.querySelectorAll(".cls");
// node.style.color="red";
// console.log(node);

//! Promioses 23/07

// let mypromise =new Promise((resolve,rejected)=>{
// let data= true
// if(data){
//   resolve("Data Fetched Successfully..")
// }
// else{
//   rejected("Failed to fetch data")
// }
// })
// mypromise.then((data)=>{
//   console.log(data);
  
// }).catch((error)=>{
//   console.log(error);
// })



// let pizza =new Promise((resolve,rejected)=>{
// let FoodAvailable= false
// if(FoodAvailable){
//   resolve("Delivered Successfully..✅😊😊")
// }
// else{
//   rejected("🤦‍♂️🤦‍♂️Shop is Closed..❌☹️☹️")
// }
// })
// pizza.then((FoodAvailable)=>{ 

//   console.log(FoodAvailable);
  
// }).catch((issue)=>{
//   console.log(issue);
// })

// let orderFood= new Promise((resolve,rejected)=>{
//   console.log("Ordering Food...😋😋");
  
//   let Food=true
//   setTimeout(()=>{
//     if (Food) {
//       resolve("Ur Food is delivered in 3 min")
//     }
//     else{
//       rejected("Food delivered")
//     }
//   },3000)
// })

//  orderFood.then((Food)=>{ 
//   console.log(Food);
// }).catch((issue)=>{
//   console.log(issue);
// })

// let eligible= new Promise((resolve,rejected)=>{
//   console.log("Eligibility..Checking...");
//   let age = Number(prompt("enter ur age.."))
//     if (age>=18) {
//       resolve("U r eligible")
//     }
//     else{
//       rejected("U r not eligible")
//     }
//   })
//  eligible.then((age)=>{ 
//   console.log(age);
// }).catch((issue)=>{
//   console.log(issue);
// })//! Eligibility

// let products=new Promise((resolve,rejected)=>{
//   fetch("https://fakestoreapi.com/products").then((data)=>{
//     resolve(data)
//   }).catch((Error)=>{
//     rejected((Error))
//   })
// })
// products.then((res)=>{
//   res.json().then((data1)=>{
//     console.log(data1);
    
//   })
// })//! API fetch

// async function fetchdata() {
//   try{
//   let res= await fetch("https://fakestoreapi.com/products")
//   let data=await res.json()
//   res.json().then((data)=>{
//   console.log(data);
// })
// }catch(error){
// console.log(error);
// }

// }
// fetchdata()



// let orderFood= new Promise((resolve,rejected)=>{
//   console.log("Ordering Food...😋😋");
  
//   let Food=true
//   setTimeout(()=>{
//     if (Food) {
//       resolve("Ur Food is delivered in 3 min")
//     }
//     else{
//       rejected("Food delivered")
//     }
//   },3000)
// })

// setTimeout(()=>{
//     if (Food) {
//       resolve("Ur Food is delivered in 3 min")
//     }
//     else{
//       rejected("Food delivered")
//     }
//   },1000)

//   setTimeout(()=>{
//     if (Food) {
//       resolve("Ur Food is delivered in 3 min")
//     }
//     else{
//       rejected("Food delivered")
//     }
//   },5000)

//  orderFood.then((Food)=>{ 
//   console.log(Food);
// }).catch((issue)=>{
//   console.log(issue);
// })

//! Display API on UI
    async function fetchdata() {
    try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    let container = document.getElementById("product-container");
    data.forEach(product => {
      let div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <h2>${product.title.slice(0,12)}</h2>
        <img src="${product.image}" alt="${product.title}" width="100" />
        <p><strong>Price:</strong> $${product.price}</p>
        <p>${product.description.substring(0, 100).slice(0,40)}...</p>
      `;
      container.appendChild(div);
    });
  } catch (error) {
    console.log("Error fetching data:", error);
  }}
fetchdata();

