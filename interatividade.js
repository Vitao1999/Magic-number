// criando o número aleatório
const min = 1;
const max = 100;

let numeroSecreto = parseInt(Math.random() * (max - min) + 1);
console.log(numeroSecreto);

const limiteTetativas = 9
let tentativasRestantes = limiteTetativas

function verificaChute() {
    
    const validaChute = document.getElementById('chutar').value;
if (validaChute >max || validaChute <min) {
    alert('Digite um número válido entre 1 e 100.');
    return;
}
if (tentativasRestantes === 0 ){
    alert('Acabaram suas chances. O número secreto era: ' + numeroSecreto);
    const btn = document.createElement('button');
btn.textContent = 'Tentar novamente'
btn.classList.add("btn-restart");
btn.addEventListener('click', function(){
    location.reload();
});
const container = document.querySelector('main div');
container.appendChild(btn);
}
document.getElementById('tentativas').textContent = 
'Tentativas restantes: '+ tentativasRestantes;
tentativasRestantes --;

if (validaChute == numeroSecreto) {
    alert('Você ganhou! O número secreto era: ' + numeroSecreto)
    location.reload();
    return;
}
 else if (validaChute < numeroSecreto) {
    document.getElementById('dicas').textContent = 
    'Você errou. O número secreto é maior.';
    return;
}

 if (validaChute > numeroSecreto){
    document.getElementById('dicas').textContent =
    'Você errou. O número secreto é menor.'
}
}




