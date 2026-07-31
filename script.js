// =====================================
// SISTEMA DE MARCAÇÕES
// =====================================


const form = document.getElementById("bookingForm");


form.addEventListener("submit", function(event){

event.preventDefault();



const marcacao = {


nome: document.getElementById("nome").value,


telefone: document.getElementById("telefone").value,


servico: document.getElementById("servico").value,


data: document.getElementById("data").value,


hora: document.getElementById("hora").value,


realizado:false


};





let marcacoes = JSON.parse(
localStorage.getItem("marcacoes")
) || [];





marcacoes.push(marcacao);





localStorage.setItem(
"marcacoes",
JSON.stringify(marcacoes)
);





alert("✅ Marcação criada com sucesso!");



form.reset();


});







// =====================================
// ABRIR PAINEL ADMIN
// =====================================


function abrirPainel(){


const codigo =
document.getElementById("codigoAdmin").value;



const codigoCorreto = "1234";



if(codigo !== codigoCorreto){


alert("❌ Código errado");


return;


}



mostrarMarcacoes();


}







// =====================================
// MOSTRAR MARCAÇÕES
// =====================================


function mostrarMarcacoes(){


const lista =
document.getElementById("listaMarcacoes");



let marcacoes = JSON.parse(
localStorage.getItem("marcacoes")
) || [];



lista.innerHTML="";



if(marcacoes.length === 0){


lista.innerHTML =
"<p>Sem marcações.</p>";


return;


}




marcacoes.forEach(function(m,index){



let estado = m.realizado
? "✅ SERVIÇO REALIZADO"
: "⏳ PENDENTE";



lista.innerHTML += `


<div class="marcacao-box">


<h3>
Cliente ${index + 1}
</h3>



<p>
<strong>Nome:</strong>
${m.nome}
</p>



<p>
<strong>Telefone:</strong>
${m.telefone}
</p>



<p>
<strong>Serviço:</strong>
${m.servico}
</p>



<p>
<strong>Data:</strong>
${m.data}
</p>



<p>
<strong>Hora:</strong>
${m.hora}
</p>



<p>
<strong>Estado:</strong>
${estado}
</p>



<button onclick="servicoRealizado(${index})">

Serviço Realizado ✅

</button>



<button onclick="apagarMarcacao(${index})">

Apagar 🗑️

</button>



</div>


`;



});



}








// =====================================
// MARCAR COMO REALIZADO
// =====================================


function servicoRealizado(index){



let marcacoes = JSON.parse(
localStorage.getItem("marcacoes")
) || [];



marcacoes[index].realizado = true;



localStorage.setItem(
"marcacoes",
JSON.stringify(marcacoes)
);



mostrarMarcacoes();



}








// =====================================
// APAGAR MARCAÇÃO
// =====================================


function apagarMarcacao(index){



let marcacoes = JSON.parse(
localStorage.getItem("marcacoes")
) || [];



marcacoes.splice(index,1);



localStorage.setItem(
"marcacoes",
JSON.stringify(marcacoes)
);



mostrarMarcacoes();



}







// =====================================
// EFEITO HEADER
// =====================================


window.addEventListener("scroll",()=>{


const header =
document.querySelector("header");



if(window.scrollY > 50){

header.style.background =
"rgba(0,0,0,0.95)";


}else{


header.style.background =
"rgba(0,0,0,0.85)";


}


});