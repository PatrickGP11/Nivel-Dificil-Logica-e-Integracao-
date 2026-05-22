// 29. PLAYLIST

class Musica {
    constructor(titulo, duracaoSegundos) {
        this.titulo = titulo;
        this.duracaoSegundos = duracaoSegundos;
    }
}

class Playlist {
    constructor(nome) {
        this.nome = nome;
        this.musicas = [];
    }
    adicionar(musica) { this.musicas.push(musica); }
    ordenarPorDuracao() {
        this.musicas.sort((a, b) => a.duracaoSegundos - b.duracaoSegundos);
    }
    listar() { return this.musicas.map(m => `${m.titulo} (${m.duracaoSegundos}s)`); }
}

const minhaLista = new Playlist("Foco no Código");
minhaLista.adicionar(new Musica("Música Longa", 300));
minhaLista.adicionar(new Musica("Música Curta", 120));
minhaLista.adicionar(new Musica("Música Média", 210));

minhaLista.ordenarPorDuracao();
console.log("Músicas ordenadas por duração:", minhaLista.listar());
console.log("");