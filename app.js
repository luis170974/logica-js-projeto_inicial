alert('Boas vindas ao jogo do número secreto!');

let numero = prompt('Qual a quantidade de números que você quer sortear?');

let numeroSecreto = Math.floor(Math.random() * numero) + 1;

console.log(numeroSecreto);

let chute
let tentativas = 1;

// enquanto o chute não for igual ao número secreto, continue pedindo um novo chute
while (chute != numeroSecreto){
    chute = prompt(`Digite um número entre 1 e ${numero}:`);

        // se o chute for igual ao número secreto, exiba uma mensagem de acerto
    if(chute == numeroSecreto) {
        break;
    }

    // se o chute for diferente do número secreto, exiba uma mensagem de erro
    else {
        
        if( chute > numeroSecreto){
            alert(`O número secreto é menor que ${chute}. Tente novamente!`);
        }
        else{
            alert(`O número secreto é maior que ${chute}. Tente novamente!`);
        }
        //tentativas = tentativas + 1;
        tentativas++;
    }

  }   


// OPERADOR TERNÁRIO
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

alert(`Você acertou!, o número secreto é ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);
