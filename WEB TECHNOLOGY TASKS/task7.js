// var a =7;
// console.log("PostIncrement", a++);
// console.log("PreIncrement", ++a);
// console.log("PostDecrement", a--);
// console.log("PreDecrement", --a);

// var a =10;
// var b = "10";
// console.log("value only", a==b);

// var a =10;
// var b = "10";
// console.log("value & datatype only", a===b);

// var a =10;
// var b = 20;
// console.log("AND Operator", a&&b);


// var a =10;
// var b = 20;
// console.log("OR Operator", a||b);

// let arr1=new Array(10,30,20,50,40)
// console.log(arr1.sort((a,b)=>{
//     return a-b
// }));//!sort



// let obj={

// name:"Karthi",
// age:"22",
// course:"Fullstack",
// Hobbies:["Cricket","Bgmi","Volleyball"]
// }
// console.log(obj);


// let obj1={

// name:"Ram",
// age:"25",
// course:"Backend",
// Hobbies:["chess","ps4"],
// skills:["sql","html"]
// }

// console.log(Object.entries(obj));//! Entries

// let obj1={

// name:"Ram",
// age:"25",
// course:"Backend",
// Hobbies:["chess","ps4"],
// skills:["sql","html"]
// }

// console.log(obj1.hasOwnProperty("course"));//! has Own Property

//  let str=prompt("Palindrome Program");
// let reverse=""
// for (let i = str.length-1; i>=0; i--) {
    
//   reverse +=str[i]

// }
// if(reverse==str)
// {
//     console.log("it is Palindrome");
// }
// else{
//     console.log("it is not a palindrome");
    
// }

// function fruitShop(Fruits) {
//   return Fruits
// }
// const shop = ["Banana", "Orange", "Grapes", "Apple"];
// if (fruitShop(shop, "cherry")) {
//   console.log("Shop contains Apple");
// } else {
//   console.log("Shop does not contain Apple");
// }

// let acc={
//     Name:"Karthi",
//     bal: 2000,
//     deposit(amnt) {
//          this.bal =this.bal+amnt;
//          console.log(amnt + " : deposited_Succesfully");
//     },
//     withdraw(withdraw_amnt) {
//       if(withdraw_amnt>this.bal){
//           console.log("Insuffficient funds");
//     }
//     else{
//         this.bal=this.bal-withdraw_amnt;
//         console.log("amnt : "+ withdraw_amnt +" withdrawl succesfully"); 
//     }},
//     checkbal()
//     {
//       console.log("Available Bal is : "+ this.bal);   
//     }}
// acc.deposit(200)
// acc.withdraw(300)
// acc.checkbal()

//!18/07

//! EVENT DELIGATION
// console.log("hello console window");

// let gp=document.getElementById("box1")

// gp.addEventListener("click",()=>{
  // console.log("hii iam box1");
//   alert("hii iam box1")
  
// })

// let parent=document.getElementById("box2")

// parent.addEventListener("click",(e)=>{
//    e.stopPropagation()
  // console.log("hii iam box2");
//    alert("hii iam box2")
  
// })

// let child=document.getElementById("box3")

// child.addEventListener("click",(e)=>{
//   e.stopPropagation()
  // console.log("hii iam box3");
//    alert("hii iam box3")
  
// })

// let ultag=document.querySelector("fruit-list")
// fruit=addEventListener('click',(e)=>{
// alert("you pressed : "+e.target.textContent)
// })

// let divContainer=document.getElementById("btn-container")

// divContainer.addEventListener('click',(e)=>{
//   if(e.target.tagName==="BUTTON")
//   alert("you pressed "+ e.target.textContent)
// })

let divCont=document.getElementById("btn-cont")

divCont.addEventListener('click',(e)=>{
 let li=document.createElement("li")
 ulCont.append(lI)
})