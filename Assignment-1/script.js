const body = document.querySelector("body");
const darkModeBtn = document.querySelector(".dark-mode-btn");
const navLinks = document.querySelectorAll("a");

let savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    body.classList.add("dark-mode");
    darkModeBtn.textContent = "Light Mode";
}

darkModeBtn.addEventListener("click",()=>{
    body.classList.toggle("dark-mode");

    if(body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
        darkModeBtn.textContent = "Light Mode";
    }else{
        localStorage.setItem("theme","light");
        darkModeBtn.textContent = "Dark Mode";
    }

    
})