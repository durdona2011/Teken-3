let q1 = document.querySelector(".q1")
let q2 = document.querySelector(".q2")
let tepaga1 = document.querySelector(".tepaga1")
let chapga1 = document.querySelector(".chapga1")
let ongga1 = document.querySelector(".ongga1")
let tepaga2 = document.querySelector(".tepaga2")
let chapga2 = document.querySelector(".chapga2")
let ongga2 = document.querySelector(".ongga2")
let pasga1 = document.querySelector(".pasga1")
let pasga2 = document.querySelector(".pasga2")



ongga1.addEventListener("click", function () {
    q1.style.left = (q1.offsetLeft + 20) + "px"
})
chapga1.addEventListener("click", function () {
    q1.style.left = (q1.offsetLeft - 20) + "px"
})
tepaga1.addEventListener("click",function(){
    q1.style.top=(q1.offsetTop - 20)+"px" 
})
pasga1.addEventListener("click",function(){
    q1.style.top=(q1.offsetTop + 20)+"px" 
})
document.addEventListener("keydown", function () {
    if (event.key == "d") {
        q1.style.left = (q1.offsetLeft + 20) + "px"
    }
})
document.addEventListener("keydown", function () {
    if (event.key == "a") {
        q1.style.left = (q1.offsetLeft - 20) + "px"
    }
})
document.addEventListener("keydown", function (event) {
    if (event.key == "w") {
        q1.style.top = (q1.offsetTop - 20) + "px";
    }
});
document.addEventListener("keydown", function (event) {
    if (event.key == "s") {
        q1.style.top = (q1.offsetTop + 20) + "px";
    }
})








ongga2.addEventListener("click", function () {
    q2.style.left = (q2.offsetLeft + 20) + "px"
})
chapga2.addEventListener("click", function () {
    q2.style.left = (q2.offsetLeft - 20) + "px"
})
document.addEventListener("keydown", function () {
    if (event.key == "ArrowRight") {
        q2.style.left = (q2.offsetLeft + 20) + "px"
    }
})
document.addEventListener("keydown", function () {
    if (event.key == "ArrowLeft") {
        q2.style.left = (q2.offsetLeft - 20) + "px"
    }
})
document.addEventListener("keydown", function (event) {
    if (event.key == "ArrowUp") {
        q2.style.top = (q2.offsetTop - 20) + "px";
    }
});
document.addEventListener("keydown", function (event) {
    if (event.key == "ArrowDown") {
        q2.style.top = (q2.offsetTop + 20) + "px";
    }
});
tepaga2.addEventListener("click",function(){
    q2.style.top=(q2.offsetTop - 20)+"px" 
})
pasga2.addEventListener("click",function(){
    q2.style.top=(q2.offsetTop + 20)+"px" 
})





