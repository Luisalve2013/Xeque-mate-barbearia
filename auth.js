const form=document.getElementById("registerForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const nome=document.getElementById("nome").value;
const email=document.getElementById("email").value;
const telefone=document.getElementById("telefone").value;
const password=document.getElementById("password").value;
const confirmar=document.getElementById("confirmar").value;

if(password!==confirmar){

alert("As palavras-passe não coincidem.");

return;

}

let clientes=JSON.parse(localStorage.getItem("clientes"))||[];

if(clientes.find(c=>c.email===email)){

alert("Este email já está registado.");

return;

}

clientes.push({

nome,
email,
telefone,
password

});

localStorage.setItem("clientes",JSON.stringify(clientes));

alert("Conta criada com sucesso!");

window.location.href="login.html";

});