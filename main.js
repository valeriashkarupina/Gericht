const intrizjki=document.querySelectorAll(".btn-nazar");

intrizjki.forEach(intrizjka=>{
    intrizjka.addEventListener("click",()=>{
        intrizjka.parentElement.classList.toggle("active")
    })
})

const openbtn=document.getElementById("openbtn")
const closebtn=document.getElementById("closebtn")
const modal=document.getElementById("modal")
openbtn.addEventListener("click", ()=>{
    modal.style.display = "block";
})

closebtn.addEventListener("click", ()=>{
    modal.style.display = "none";
})