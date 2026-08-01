const form = document.getElementById("bookingForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const cliente = JSON.parse(localStorage.getItem("clienteLogado"));

if(!cliente){

alert("Inicia sessão primeiro.");

window.location = "login.html";

return;

}

let marcacoes = JSON.parse(localStorage.getItem("marcacoes")) || [];

marcacoes.push({

cliente: cliente.email,

nome: cliente.nome,

servico: document.getElementById("servico").value,

data: document.getElementById("data").value,

hora: document.getElementById("hora").value

});

localStorage.setItem("marcacoes", JSON.stringify(marcacoes));

alert("Marcação realizada com sucesso!");

form.reset();

});

}