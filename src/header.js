window.addEventListener("scroll", function(){
    var header = this.document.getElementById("header") 
    header.classList.toggle("rolar", window.scrollY > 120 )
})


var menu = document.getElementById("menu")
var botao = document.getElementById("btn-abrir")

botao.addEventListener("click", function(){
    menu.classList.add("abrir")
})

menu.addEventListener("click", function(){
    menu.classList.remove("abrir")
})