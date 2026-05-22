// 21. CARRINHO DE COMPRAS

class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
}

class Carrinho {
    constructor() { this.produtos = []; }
    adicionar(produto) { this.produtos.push(produto); }
    calcularTotal() {
        return this.produtos.reduce((total, p) => total + p.preco, 0);
    }
}

const meuCarrinho = new Carrinho();
meuCarrinho.adicionar(new Produto("Teclado Mecânico", 250));
meuCarrinho.adicionar(new Produto("Mouse Gamer", 120));
console.log(`Total do Carrinho: R$ ${meuCarrinho.calcularTotal()}`);
console.log("");