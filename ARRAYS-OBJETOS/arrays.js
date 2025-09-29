// ARRAYS

// Exercicio 1 - Criar e Iterar sobre um Array
const numeros1 = [1, 2, 3, 4, 5];

for (let i = 0; i < numeros1.length; i++) {
    console.log(numeros1[i]);
}

// Exercicio 2 - Manipular um Array
const frutas = ['maçã', 'banana', 'laranja'];

frutas.push('morango');
frutas.shift();

console.log(frutas);

// Exercício 3 - Filtragem de Array
const numeros2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const numerosPares = numeros2.filter(num => num % 2 === 0);

console.log(numerosPares);

// Exercício 4 - Encontrar o Maior Valor
const numeros3 = [5, 12, 8, 23, 7];

const maiorValor = Math.max(...numeros3);

console.log(maiorValor);

// Exercício 5: Soma dos Elementos
const numeros4 = [1, 2, 3, 4, 5];

const soma = numeros4.reduce((acc, num) => acc + num, 0);

console.log(soma);