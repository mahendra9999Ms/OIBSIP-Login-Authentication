function register(){

let user = document.getElementById("regUser").value;
let pass = document.getElementById("regPass").value;

localStorage.setItem("username", user);
localStorage.setItem("password", pass);

alert("Registration successful");
window.location.href="login.html";
}

function login(){

let user = document.getElementById("loginUser").value;
let pass = document.getElementById("loginPass").value;

let storedUser = localStorage.getItem("username");
let storedPass = localStorage.getItem("password");

if(user === storedUser && pass === storedPass){

alert("Login successful");
window.location.href="dashboard.html";

}else{

alert("Invalid credentials");

}

}

function logout(){

localStorage.removeItem("username");
localStorage.removeItem("password");

window.location.href="login.html";

}
