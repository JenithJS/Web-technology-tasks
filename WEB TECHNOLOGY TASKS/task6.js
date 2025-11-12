let inp1=document.getElementById("inp1")
let eye1=document.getElementById("eye1")
eye1.addEventListener('click',()=>{

    if (inp1.type=="password") {
        inp1.type="text"
        eye1.src="./222-removebg-preview.png"
    }
    else{
        inp1.type="password"
        eye1.src="./44-removebg-preview.png"
    }
})

let pop = document.getElementById("popup")

function openPop() {
  pop.classList.add("open-popup")
}

function closePop() {
  pop.classList.remove("open-popup")
}
