// ARRAYS E OBJETOS

// Exercício 11: Array de Objetos
const livros = [
    { titulo: '1984', autor: 'George Orwell', anoDePublicacao: 1949 },
    { titulo: 'A Revolução dos Bichos', autor: 'George Orwell', anoDePublicacao: 1945 },
    { titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', anoDePublicacao: 1953 }
];

livros.forEach(livro => console.log(livro.titulo));

// Exercício 12: Atualizar Valores de Objetos em um Array
const carros = [
    { marca: 'Fiat', modelo: 'Uno', ano: 2010 },
    { marca: 'Ford', modelo: 'Focus', ano: 2015 },
    { marca: 'Chevrolet', modelo: 'Cruze', ano: 2018 }
];

carros.forEach(carro => carro.ano = 2025);

console.log(carros);

// Exercício 13: Encontrar um Objeto em um Array
const pessoas = [
    { nome: 'João', idade: 28, cidade: 'São Paulo' },
    { nome: 'Maria', idade: 35, cidade: 'Rio de Janeiro' },
    { nome: 'Pedro', idade: 40, cidade: 'Belo Horizonte' }
];

const pessoaMaiorQue30 = pessoas.find(pessoa => pessoa.idade > 30);

console.log(pessoaMaiorQue30.nome);
