// 22. BIBLIOTECA DIGITAL

class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
}

class Biblioteca {
    constructor() { this.livros = []; }
    adicionarLivro(livro) { this.livros.push(livro); }
    buscarPorAutor(nome) {
        return this.livros.filter(l => l.autor.toLowerCase() === nome.toLowerCase());
    }
}

const minhaBiblioteca = new Biblioteca();
minhaBiblioteca.adicionarLivro(new Livro("O Hobbit", "Tolkien"));
minhaBiblioteca.adicionarLivro(new Livro("O Senhor dos Anéis", "Tolkien"));
minhaBiblioteca.adicionarLivro(new Livro("Dom Casmurro", "Machado de Assis"));

const livrosMachado = minhaBiblioteca.buscarPorAutor("Machado de Assis");
console.log(`Livros encontrados do autor Machado de Assis:`, livrosMachado.map(l => l.titulo));
console.log("");