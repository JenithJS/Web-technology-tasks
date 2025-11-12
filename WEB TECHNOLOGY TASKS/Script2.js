//!JAVASCRIPT

console.log("Java Script");

// var a;
// a=10;

// a="String";

// var a=true
// console.log(a);
// console.log(a);


// let c;
// c=20;
// c="hello"
// let c=true;

// console.log(c);


// const b=444;

// console.log(b);

// var a=10;
// console.log(a);

// let b = 30;
// console.log(b);

// const c =50;
// console.log(c);



// function demo() {

//     vara=20;
//     console.log(a);
    
// }


// var a = 10;
// let b = 20;
// const c = 30;
// console.log(a);
// console.log(b);
// console.log(c);

// function demo() {
//     var d = 40;
//     let e = 50;
//     console.log(d);
//     console.log(e);
    
// }

// demo()


// var a = 10;
// console.log(a , typeof a);

// var b = "hello"
// console.log(b , typeof b);

// var c = true;
// console.log(c , typeof c);

// var d;
// console.log(d, typeof d);

// var e = null;
// console.log(e , typeof e);


// var f = 123456789987n;
// console.log(f , typeof f);

// let fun =function demo() {
//     console.log("Helo Function");
    
// }

// console.log(fun , typeof fun);

// let arr = [];
// console.log(arr,  typeof arr);

// let obj = {};
// console.log(obj , typeof obj);


//!21/06

// var a =10;
// var b = 20;
// console.log("Addition", a+b);

// var a =30;
// var b = 20;
// console.log("Substraction", a-b);

// var a = 3;
// var b = 2;
// console.log("Multiplication", a*b);

// var a =10;
// var b = 2;
// console.log("Division", a/b);

// var a =10;
// var b = 3;
// console.log("Quotient", a%b);

// var a = 2;
// var b = 4;
// console.log("Power", a**b);

// var a =10;
// var b = 20;
// console.log("Equals", a=b);

// var a =10;
// var b = 20;
// console.log("a=a+b", a+=b);

// var a =10;
// var b = 20;
// console.log(a-=b);

// var a =10;
// var b = 20;
// console.log(a*=b);

// var a =10;
// var b = 20;
// console.log(a/=b);

// var a =10;
// var b = 20;
// console.log(a%=b);

// var a =7;
// console.log("PostIncrement", a++);
// console.log("PreIncrement", ++a);
// console.log("PostDecrement", a--);
// console.log("PreDecrement", --a);

// var a =10;
// var b = 20;
// console.log("Greater than",a<b);

// var a =10;
// var b = 20;
// console.log("Lesser than",a>b);

// var a =10;
// var b = 20;
// console.log("Leser than or equal to",a<=b);

// var a =10;
// var b = 20;
// console.log("Greater than or equal to", a>=b);

// var a =10;
// var b = "10";
// console.log("value only", a==b);

// var a =10;
// var b = "10";
// console.log("value & datatype only", a===b);

// var a =10;
// var b = "10";
// console.log("NOT Equal", a!=b);

// var a =10;
// var b = 20;
// console.log("AND Operator", a&&b);

// var a =10;
// var b = 20;
// console.log("OR Operator", a||b);

// var a = 10;
// var b = 5;
// console.log("AND Condiction", a > 5 && b < 5);
// console.log("OR Condiction", a > 5 || b < 5);

// let num = 7;
// let res = (num % 2 ==0) ? "It is a Even Number" : "It is a Odd Number"
// console.log(res);

// let no = prompt("Enter the Number: ")
// let result = (no % 2 ==0) ? "It is a Even Number" : "It is a Odd Number"
// console.log(result);

// var a =10;
// var b =20;
// if (a<b) {
//     console.log(a);
// }

// if (a>b) {
    // console.log(a);
// }
// else
// {
//     console.log(b);
// }

// let v = 7;
// if (v>0) {
//     console.log("positive number");
// }
// else if (v<0) {
//     console.log("Negetaive number");
// }
// else {
//     console.log("number is zero");
// }



// !1.
// function Hii() {
// console.log("hello");

// }
// Hii()

//! 2.
// function hlo(para) {
// console.log("hiiii")
    
// }
// hlo(2,2)

//! 3.
// function demo() {
//     console.log("hi im named function");
// }
// demo()

//! 4.
// function add(a,b) {
// return a+b    
// }console.log(add(2,2));

// greeting( function demo()) 
// {
    
// }


// !25/06

// let num=123
// console.log( typeof String(num));

// let boolean=true;

// console.log( (boolean));

// console.log(boolean,typeof boolean);




// let str=prompt("Palindrome Program");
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
    
// }//!Palindrome



// function demo(a,b) {
//     return a-b;
// }
// console.log(demo(2,4));
// //

// let arr=(a,b)=>a-b
// console.log(arr(2,4));
// //

// let arr1=a=>a*a
// console.log(arr1(2));
// //

// let arr3=(a,b)=>a+b
// console.log(arr3(3,4));


// !27/06

//! IIFE

// (function demo() {

//     console.log("hello")

// })();

// (function dee() {
//    console.log("hiii")
// })()

// !HOF

// function outerfunc() {
//     return function demo() {
//         return "hii"
//     }
// }
// let res=outerfunc()
// console.log(res());


// function add(a,b) {
//     console.log(a+b)
// }

// function sub(a,b) {
//     console.log(a-b);
// }

// function mul(a,b) {
//     console.log(a*b);
// }

// function div(a,b) {
//     console.log(a/b);
// }


// function HOF(a,b,operation) {
//     console.log(operation(a,b));
// }


//!30./06 Strings

// var a="karthi"
// console.log(a);

// var b='vamshi'
// console.log(b);

// var c=`gourav`
// console.log(c);

// var a="karthi"
// var sal=10000


// console.log(a.length);
// let result=sal.toString()
// console.log(sal, typeof result)

let str="     JavaScript     "

// console.log(str.toUpperCase());
                
// console.log(str.toLowerCase());

// console.log(str.length);

// console.log(str.trimStart().length);

// console.log(str.trimEnd().length);

// console.log(str.trim().length);

// console.log(str.split(''));


// console.log(str.charAt(0)+toUpperCase +" "+str.charAt());

// let a="hii hii hii"

// console.log(a.replace("h","H"));

// console.log(a.replaceAll("hii","bye"));

// console.log(str.split(''));


//!01/07>>>>>>>

//!Arrays

// let arr=[]
// arr[0]=10
// arr[1]=20
// arr[2]=30
// arr[3]=40
// arr[4]=50

// let arr=[10,20,30,40,50]

// arr[2]=200//!modify

// delete arr[3]//!delete

// console.log(arr);

// let arr1=new Array()
// arr1[0]=10
// arr1[1]=20
// arr1[2]=30
// arr1[3]=40
// arr1[4]=50

// let arr1=new Array(10,30,20,50,40)

// console.log(arr1);

// let arr2=new Array(10,"hii",true,null,[100,200])

// console.log(arr2[4][1]);

// console.log(arr2,typeof arr2);

// console.log(arr1.pop());//!pop

// console.log(arr1.push(100),arr1);//!push

// console.log(arr1.unshift(200),arr1);//!unshift

// console.log(arr1.shift(),arr1);//!unshift

// console.log(arr1.splice(0,3,"hii"),arr1);//!splice

// console.log(arr1.reverse(),arr1);//!reverse

// console.log(arr1.sort((a,b)=>{
//     return b-a
// }));//!sort

// console.log(arr1.slice(0,2));//!slice

// let b=[2,3,4,5]
// let c=[6,7,8,9]

// console.log(arr1.concat(b,c));//!concat

// for (let i in arr1) {
//    console.log(i);
//     }//!for in

// for (let i of arr1) {
//     console.log(i);
// }//!for of

// arr1.forEach(i) => {
//     console.log(i);
    
// });//!for each

// for (let i in arr1) {
//     console.log(`index:${i},value:${arr1[i]}`);
//     }//!string interpolation

// let num=[1,2,3,4,5,6,7,8,9,10]
// console.log(num.filter((a)=>{
//     return a > 5
// }));//!filter

// let num1=[1,2,3,4,5,6,7,8,9,10]
// console.log(num.filter((a)=>{
//     return a% 2==0
// }));//!filter even

// let num3=[1,2,3,4,5,6,7,8,9,10]
// console.log(num.filter((a)=>{
//     return a%2==1
// }));//!filter odd

// console.log(num.map((a=>{
//     return a+400
// })));//!Map

// const sum=num.reduce((accumulator,value)=>{
// accumulator+value
// },4);

// console.log(sum);

//!02/07

// let res=even.filter((num)=>
    //     num%2==0)
// console.log(res);//!even

// let odd=[1,2,3,4,5,6,7,8,9,10]

// let res1=odd.filter((num1)=>
    //     num1%2==1)
// console.log(res1);//!Odd

// let ar=["hii","Hello","Cat","Dogs","World","Bye"]

// let result=ar.filter((word)=>word.length>3)
// console.log(result);//!word>3


// let ress=arrr.filter((char)=>char.startsWith('A'))
// console.log(ress);//!char starts with A

// let arr3=[-3,-4,-5,-1,0,2,4,5,7]

// let resu=arr3.filter((i)=>i>0)

// console.log(resu);//!+ve

  
// let arr3=[18,22,15,24,13,34,64]

// let resu=arr3.filter((i)=>i>18)

// console.log(resu);//!Adults Age


// let arr=["Alex","John","Sam"]

// let res=arr.map((a)=> "Mr."+a )
// console.log(res);//!concat using Map

// let arr=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]

// let res=arr.map((a)=>a*a)
// console.log(res);//!square

// let arrr=["Apple","Avacado","grapes","orange","mango"]

// let res=arrr.map((a)=>"length:"+a.length+"   "+a)
// console.log(res);//!length with  Fruit name

// let arr=[1,2,3,4,5,6]


// let res=arr.reduce((acc,arr)=>{
//     return acc+arr
// })
// console.log(res);//!sum

// let res1=arr.reduce((acc,arr)=>{
//     return acc*arr
// })
// console.log(res1);//!Mul

// let res=arr.reduce((acc,val)=>acc>val?acc:val);
// console.log(res);//!MAX value

// let res=arr.reduce((acc,val)=>{
//     if(acc>val){
//         return acc
//     }
//        else(val>acc)
//         return val
//        })
// console.log(res);//!MAX value using If condition

//!03/07

//! Objects

// let obj={}
// console.log(obj);//! Using Literals

// let obj1=new Object()
// console.log(obj1);//! Using Constructor

// function Person(name,age) {
//     this.name=name
//     this.age=age
// }
// let obj2=new Person("Karthi",22)
// console.log(obj2);//! Constructor Fun

// let obj={

// obj.name="Karthi"
// obj.age="22"
// console.log(obj);//! Storing

// name:"Karthi",
// age:22,
// course:"Fullstack"
// }
// console.log(obj);

// obj.age=25//! Modify
// console.log(obj);

// delete obj.age
// console.log(obj);//! Delete

//! Obj Methods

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

// console.log(Object.keys(obj));//! keys
// console.log(Object.values(obj));//! values
// console.log(Object.entries(obj));//! Entries
// console.log(obj.hasOwnProperty("lang"));//! has Own Property
// console.log(Object.assign(obj1,obj));//! Assign

// console.log(Object.seal(obj));//! seal the key
// obj.name="john"

// console.log(Object.isSealed(obj));//! checks the key is sealed or not

// console.log(Object.freeze(obj));//! freeze the key
// obj.age="30"

// console.log(Object.isFrozen(obj));//! checks freeze or not

// console.log(obj.Hobbies[1]);//! print the value using index

//!07/07
// let obj={
//  name:"karthi",
//  age : 22,
//  course: "Java Fullstack",
//  displayinfo :function () {
//     console.log("name:",this.name);
//     console.log("age:",this.age);
//     console.log("course:",this.course);
//  }
// }
// console.log(obj);
// obj.displayinfo()//!

// let obj1={
//     add:function (a,b) {
//         return a+b
//     },
//     sub:function (a,b) {
//         return a-b
//     },
//     mul:function (a,b) {
//         return a*b
//     },
//     div:function (a,b) {
//         return a/b
//     },
//     mod:function (a,b) {
//         return a%b
//     },
//     AE:function (a,b) {
//         if(b===0){
//             return "it is not possible"
//         }
//         else{
//           return a/b
//         }
//     },
//     greet(){
//         console.log("hii hello");
        
//     }
// }
// console.log(obj1.greet());

// console.log(obj1.add(2,2));
// console.log(obj1.sub(2,2));
// console.log(obj1.mul(2,2));
// console.log(obj1.div(2,2));
// console.log(obj1.mod(2,2));
// console.log(obj1.AE(2,2));


//! BANK ACCOUNT using Object
// let account={
//     holdername:"Karthik",
//     balance: 2000,
//     deposit(Amount) {
//          this.balance +=Amount;
//          console.log(Amount + " : deposited_Succesfully");
//     },
//     withdraw(withdraw_amount) {
//       if(withdraw_amount>this.balance){
//           console.log("Insuffficient funds");
//     }
//     else{
//         this.balance -=withdraw_amount;
//         console.log("Amount : "+ withdraw_amount +" withdrawl succesfully"); 
//     }},
//     checkbalance()
//     {
//       console.log("Available Balance is : "+ this.balance);   
//     }}
// account.deposit(200)
// account.withdraw(300)
// account.checkbalance()

//!08/07

// alert("hii hello")

// prompt("enter the username")

// confirm("hii")

// open("https://www.amazon.com")

// close("https://www.amazon.com")

// function f1() {
//     console.log("hii iam fun 1 exe after 3 sec");
// }
// function f2() {
//     console.log("hii iam fun 2 exe after 8 sec");
// }
// function f3() {
//     console.log("hii iam fun 3 exe after 1 sec");
// }
// f1()
// f2()
// f3()

// let set=setTimeout(() => {
//     console.log("hii iam fun 1 exe after 3 sec");
// },3000);

// setTimeout(() => {
//     console.log("hii iam fun 2 exe after 8 sec");
// },8000);

// setTimeout(() => {
//     console.log("hii iam fun 3 exe after 1 sec");
// },1000);

// setInterval((set) => {
//     console.log("hii");
    
//     clearTimeout(set)
// },1000);

// clearInterval(set)

//!10/07

// let h1tag=document.createElement("h1")


// h1tag.append("hii hello hmm")

// document.body.append(h1tag)

// h1tag.innerHTML="<i>Hii how are you</i>"

// h1tag.innerText="<i>Hii how are you</i>"

// h1tag.textContent="<i>Hii how are you</i>"

// // console.log(h1tag.setAttribute("heyyy"));

// h1tag.setAttribute("id","demo")

// console.log(h1tag.getAttribute("id"));

// console.log(h1tag.removeAttribute("demo"));

// // h1tag.remove()
// console.log(h1tag);

// let sec=document.createElement("section")
// console.log(sec);
// document.body.append(sec)

// let div1=document.createElement("div")
// div1.innerText="Mama"
// sec.append(div1)

// let p1=document.createElement("p")
// p1.innerText="Hii hello"
// div1.append(p1)

// let h1tag=document.createElement("h1")
// h1tag.innerText="machi"
// sec.append(h1tag)


// let img1=document.createElement("img")
// img1.setAttribute("src","./download.jpg")
// img1.setAttribute("altname","flipkart")
// document.body.append(img1)
// console.log(img1);

//! 11/07

// let anc1=document.createElement("a")
// anc1.setAttribute("href","www.amazon.com")
// anc1.setAttribute("download","amazon")
// document.body.append(anc1)
// console.log(anc1);

// let div=document.createElement("div")

// div.innerText="Thank you ! your details has Succesfully Submitted...!"

// let But1=document.createElement("Button")
// But1.innerText="OK"
// document.body.append(But1)

// document.body.append(div)

// let But=document.createElement("Button")
// But.innerText="Submit"
// document.body.append(But)


































