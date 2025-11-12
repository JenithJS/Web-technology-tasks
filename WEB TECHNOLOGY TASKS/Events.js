// let  btn=document.getElementById("btn")

// btn.onmouseup=function(){
// alert('Hii btn clicked')
// }
// console.log(btn);


// let  btn=document.getElementById("btn")
// btn.addEventListener('mouseup',()=>{
// confirm("Hii iam btn")
// })

// document.body.addEventListener('keydown',function (event) {
//     console.log("keydown",event.key);
//     if (event.key="enter") {
//         alert("U have pressed ENTER key ") 
//     }})//! KEY DOWN

// document.body.addEventListener('keyup',function (event) {
//     console.log("keyup",event.key);
//     if (event.key="enter") {
//         alert("U have pressed ENTER key ") 
//     }}) //! KEY UP
    
    const btn=document.getElementById("btn")
    btn.addEventListener('click',function () {
    let username=prompt("Enter Anything 🙂")
        console.log("Entered Usernames:",username);      
    })
    
    