const carrinho = [
    { nome: 'livro', preco: 50, qtd: 2 },
    { nome: 'caneta', preco: 5, qtd: 4 },
    { nome: 'caderno', preco: 15, qtd: 1 }
];

const totalGasto = carrinho.filter(item => item.preco > 20).map(item => item.preco * item.qtd).reduce((acc, p) => acc + p, 0);
console.log(totalGasto)