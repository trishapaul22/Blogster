const btn = document.getElementById("themeBtn");
const body = document.body;

if(localStorage.getItem("theme") === "dark"){
    body.classList.add("dark");
    btn.textContent = "Light Mode";
}

btn.addEventListener("click", ()=>{
    body.classList.toggle("dark");

    if(body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
        btn.textContent ="Light Mode";
    }
    else{
        localStorage.setItem("theme","light");
        btn.textContent = "Dark Mode";
    }
});