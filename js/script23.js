// 23. SISTEMA DE RPG

class Personagem {
    constructor(nome, vida, ataque) {
        this.nome = nome;
        this.vida = vida;
        this.ataque = ataque;
    }
    atacar(inimigo) {
        console.log(`${this.nome} ataca ${inimigo.nome}!`);
        inimigo.vida -= this.ataque;
    }
}

const guerreiro = new Personagem("Aragorn", 100, 20);
const orc = new Personagem("Orc Supervisor", 50, 10);

guerreiro.atacar(orc);
console.log(`Vida restante do ${orc.nome}: ${orc.vida}`);
console.log("");