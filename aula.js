// (1)

function saudacao(msg){
    return 'olá seja bem vindo'
}

console.log(saudacao());

// (2)

const prompt = require("prompt-sync")();

let nome = prompt("Qual seu nome?");

if (nome){
    console.log("Bom dia " + nome);
}
else{
    console.log("O cara não disse o nome");
}

// (3)

function soma(){

    const prompt = require("prompt-sync")();

    let N1 = Number(prompt("Qual o primeiro número"));
    let N2 = Number(prompt("Qual o segundo número"));

    soma1 = N1 + N2;

    console.log("A soma dos dois números é " + soma1)
}

soma();

// (4)

function dobro(){

    const prompt = require("prompt-sync")();

    let N1 = Number(prompt("Qual o número?"));
    

    dobro1 = N1 * 2;

    console.log("O dobro do seu número é " + dobro1);
}

dobro();

// (5)

function comparacao(){

const prompt = require("prompt-sync")();

    let numero = Number(prompt("Qual o número que vamos analisar? "));

    if (numero % 2 == 0){
        console.log("O número é par ");
    }
    else {
        console.log("O número é impar");
    }
}

comparacao();

// (6)

function comparacao2(){
    
const prompt = require("prompt-sync")();

let num1 = Number(prompt("Qual o primeiro número "));
let num2 = Number(prompt("Qual o segundo número "));

if (num1 > num2){
    console.log("O primeiro número é maior " );
}
else{
    console.log("O segundo número é maior ");
}

}

comparacao2();

// (7)

function media(){

const prompt = require("prompt-sync")();

let nota1 = Number(prompt("Qual a nota do primeiro trimestre "));
let nota2 = Number(prompt("Qual a nota do segundo trimestre "));
let nota3 = Number(prompt("Qual a nota do terceiro trimestre "));

soma = nota1 + nota2 + nota3;
notaMedia = soma / 3;

console.log("A média do aluno é de " + notaMedia);
}

media();

// (8)

(celsius * 9/5) + 32;

function graus(){

const prompt = require("prompt-sync")();

    let celsius = Number(prompt("Qual a temperatura"));
    
    let conversao = (celsius * 9/5) + 32;

    console.log(" temperatura em farenhait é de " + conversao);
}

graus();

// (9)

function contador(num) {
  for (let i = 1; i <= num; i++) {
    console.log(i);
  }
}


contador(5);

// (10)

function tabuada(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
  }
}


tabuada(7);