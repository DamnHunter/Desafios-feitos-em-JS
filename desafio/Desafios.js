function pressionado(){
    let texto = document.getElementById('produto').value;
    let titulo = document.getElementById('titulo');
    titulo.textContent = 'olá' // Ao ser clicado, o botão mudará o título do site.
    alert(`${texto}`)
}
function soma(){
    const numone = Number(document.getElementById('soma1').value);
    const numtwo = Number(document.getElementById('soma2').value);
    let soma;
    soma = numone + numtwo;
    alert(`${soma}`)
    // Esta seria uma função que ao ser chamada executaria a soma entre os dois valores colocados pelo usuário.
}
function divisao(){
    const numone = Number(document.getElementById('soma1').value);
    const numtwo = Number(document.getElementById('soma2').value);
    let divi;
    if (numtwo == 0){
        alert('Não insira o número 0!');
        return;
    } else {
        divi = numone / numtwo;
        alert(`${divi}`);
    }
     // Esta seria uma função que ao ser chamada executaria a divisão entre os dois valores colocados pelo usuário e em seguida o exibe.
}
function subtracao(){
    const numone = Number(document.getElementById('soma1').value);
    const numtwo = Number(document.getElementById('soma2').value);
    let sub;
    sub = numone - numtwo;
    alert(`${sub}`)
     // Esta seria uma função que ao ser chamada executaria a substração entre os dois valores colocados pelo usuário e em seguida o exibe.
}
function multiplicacao(){
    const numone = Number(document.getElementById('soma1').value);
    const numtwo = Number(document.getElementById('soma2').value);
    let mult;
    mult = numone * numtwo;
    alert(`${mult}`);
     // Esta seria uma função que ao ser chamada executaria a multiplicação entre os dois valores colocados pelo usuário e em seguida o exibe.
}
function converter(){
    const temp = parseFloat(document.getElementById('temp').value);
    let fha = temp + 273;
    alert(`${fha}°F`)
    // Ao ser chamada pelo botão, ela converte o valor para a unidade fahrenheit e em seguida o exibe.
}
function parouimpa(){
    const num = parseInt(document.getElementById('num').value);
    if(num%2 == 0){
        alert("Par!")
    } else {
        alert("Ímpar :(")
    }
}
function separar(){
    let frase = document.getElementById('palavra').value;
    let fraseseparada = frase.split(' ');
    console.log(`${fraseseparada}`)

}
function verifynum(){
    const num = parseInt(document.getElementById('numverify').value)
    if( num > 0) {
        alert('é um numero positivo')
    } else if ( num < 0){
        alert('Seu numero é negativo')
    } else if ( num == 0) {
        alert ('Seu numero é zero?')
    }
}
function verifyidade(){
    const idade = parseInt(document.getElementById('idade').value);
    if (idade <= 18){
        alert('Não pode menores de 18!')
    }
}

function anobisex(){
    const ano = parseInt(document.getElementById('ano').value);
    if(ano % 4 == 0 ){
        alert('Ano bisexto!')
    } 
} 

function media(){
    const numum = parseInt(document.getElementById('num1').value);
    const numdois = parseInt(document.getElementById('num2').value);
    const numtres = parseInt(document.getElementById('num3').value);

    let media = (numum + numdois + numtres) / 3;
    if( numum < 0 || numdois < 0 || numtres < 0){
        alert("Apenas numeros válidos");
        return;
    }
    alert(`${media}`)
}