// 27. AGENDA DE CONTATOS

class Contato {
    constructor(nome, telefone) {
        this.nome = nome;
        this.telefone = telefone;
    }
}

class Agenda {
    constructor() { this.contatos = []; }
    adicionar(contato) { this.contatos.push(contato); }
    excluirPorNome(nome) {
        this.contatos = this.contatos.filter(c => c.nome.toLowerCase() !== nome.toLowerCase());
    }
    listar() { return this.contatos.map(c => c.nome); }
}

const minhaAgenda = new Agenda();
minhaAgenda.adicionar(new Contato("Ana", "9999-9999"));
minhaAgenda.adicionar(new Contato("Bruno", "8888-8888"));

console.log("Antes de excluir:", minhaAgenda.listar());
minhaAgenda.excluirPorNome("ana");
console.log("Após excluir 'ana':", minhaAgenda.listar());
console.log("");