let palavrinha = prompt("Qual é a palavra, menor?")
let palavra = palavrinha.split('');
function verificandosehapossivelresenha(palavra){
    let palavraagora;
    let tamanho = 0;
    for ( let i = 0; i < palavra.length; i++){
        tamanho = palavra.length
            let max = tamanho - 1;
            for (let k = 0; k < max; k++){
               if(palavra[k] != palavra[max - k]){
                alert("não é um palíndromo")
                  return
               }
            }

    }
 alert("É um palíndromo")
}


