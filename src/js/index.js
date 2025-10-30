const button =  document.querySelector(".btn-plataform");
const platformElement = document.querySelector(".btn-plataform .plataforms")

button.addEventListener("click", ()=>{
    platformElement.classList.toggle("active")
});