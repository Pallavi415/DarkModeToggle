const btn = document.getElementById("toggle");
const icon = document.getElementById("icon");

function loadTheme(){

const saved = localStorage.getItem("theme");

if(saved){
document.body.classList.toggle("dark", saved === "dark");
}else{

const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.body.classList.toggle("dark", systemDark);

}

updateIcon();

}

function updateIcon(){
icon.textContent =
document.body.classList.contains("dark") ? "☀️" : "🌙";
}

btn.onclick = () => {

document.body.classList.toggle("dark");

const theme =
document.body.classList.contains("dark") ? "dark" : "light";

localStorage.setItem("theme", theme);

updateIcon();

};

loadTheme();