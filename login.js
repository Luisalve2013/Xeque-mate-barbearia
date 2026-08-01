const form=document.getElementById("loginForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

let clientes=JSON.parse(localStorage.getItem("clientes"))||[];

let cliente=clientes.find(c=>c.email===email&&c.password===password);

if(!cliente){

alert("Email ou palavra-passe incorretos.");

return;

}

localStorage.setItem("clienteLogado",JSON.stringify(cliente));

alert("Bem-vindo, "+cliente.nome+"!");

window.location.href="perfil.html";

});