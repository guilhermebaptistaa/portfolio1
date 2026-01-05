var trilha = document.getElementById("trilha")
var body = document.querySelector("body")
var sobremin = document.getElementById("sobre-min")
var skills = document.getElementById("skills")
var projeto = document.getElementById("projeto")
var header = document.getElementById("header")



trilha.addEventListener("click", function(){
    trilha.classList.toggle("togo")
    body.classList.toggle("togo")
    sobremin.classList.toggle("togo")
    skills.classList.toggle("togo")
    projeto.classList.toggle("togo")
    header.classList.toggle("togo")
})
