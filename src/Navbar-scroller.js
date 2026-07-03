const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY > window.innerHeight * 0.5){

navbar.classList.add("active");

}
else{

navbar.classList.remove("active");

}

});