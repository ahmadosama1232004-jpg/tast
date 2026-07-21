const form = document.getElementById("userForm");
const but = document.getElementById("button");

const all =document.getElementById("all");

const x =document.getElementById("new");

const but2 =document.getElementById("but");

form.onsubmit = (e) => {
    e.preventDefault(); 
}
but.onclick =()=>{
all.style.display = "none";
x.style.display = "grid";
}
but2.onclick=()=>{
  all.style.display = "grid";
x.style.display = "none";  
}
