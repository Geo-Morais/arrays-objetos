// OBJETOS

// Exercício 6: Criar e Acessar um Objeto
const pessoa = {
    nome: 'João',
    idade: 25,
    profissao: 'Desenvolvedor'
};

console.log(pessoa.nome);
console.log(pessoa.idade);
console.log(pessoa.profissao);

// Exercício 7: Modificar um Objeto
const carro = {
    marca: 'Fiat',
    modelo: 'Uno',
    ano: 2010
};

carro.ano = 2025;

console.log(carro);

// Exercício 8: Adicionar Propriedade ao Objeto
const livro = {
    titulo: 'JavaScript: The Good Parts',
    autor: 'Douglas Crockford'
};

livro.anoDePublicacao = 2008;

console.log(livro);

// Exercício 9: Iterar sobre as Propriedades de um Objeto
const produto = {
    nome: 'Camiseta',
    preco: 49.99,
    quantidade: 100
};

for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
}

// Exercício 10: Função para Exibir um Objeto
const estudante = {
    nome: 'Maria',
    idade: 22,
    curso: 'Engenharia'
};

function exibirEstudante(estudante) {
    console.log(`O estudante ${estudante.nome} tem ${estudante.idade} anos e está cursando ${estudante.curso}.`);
}

exibirEstudante(estudante);