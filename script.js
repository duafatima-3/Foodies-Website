
function sayHello(){
const heading=document.querySelector(".images h2");
heading.textContent="Explore Our Delicious Food!";
heading.style.color="#8b4513";
heading.scrollIntoView({behavior:"smooth"});
}
const contactForm=document.getElementById("contactForm");
contactForm.addEventListener("submit",function(event){
event.preventDefault();
const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const phone=document.getElementById("phone").value.trim();
const food=document.getElementById("food").value;
const quantity=document.getElementById("quantity").value;
const message=document.getElementById("message").value.trim();
if(name===""||email===""||phone===""||food===""||quantity===""){
alert("Please fill in all required fields.");
return;
}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
alert("Please enter a valid email address.");
return;
}
if(!/^[0-9]{11}$/.test(phone)){
alert("Please enter a valid 11-digit phone number.");
return;
}
if(Number(quantity)<1){
alert("Quantity must be at least 1.");
return;
}
if(message!==""&&message.length<10){
alert("Instructions must contain at least 10 characters.");
return;
}
const confirmation=document.createElement("p");
confirmation.textContent="Thank you, "+name+"! Your "+quantity+" "+food+" order request has been received.";
confirmation.style.color="green";
confirmation.style.fontWeight="bold";
contactForm.appendChild(confirmation);
contactForm.reset();
});
