function searchVendor(){
let input = document.getElementById("search").value.toLowerCase();
let cards = document.getElementsByClassName("vendor-card");

for(let i=0;i<cards.length;i++){
let text = cards[i].innerText.toLowerCase();

if(text.includes(input)){
cards[i].style.display="block";
}else{
cards[i].style.display="none";
}
}
}

function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u!="" && p!=""){
alert("Login Successful");
window.location.href="dashboard.html";
}else{
alert("Enter Details");
}
}

function addVendor(){
alert("Vendor Added");
}