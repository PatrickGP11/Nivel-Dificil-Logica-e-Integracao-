// 30. SIMULADOR DE ELEVADOR

class Elevador {
    constructor(totalAndares, capacidade) {
        this.andarAtual = 0;
        this.totalAndares = totalAndares;
        this.capacidade = capacidade;
        this.pessoas = 0;
    }
    entrar() {
        if (this.pessoas < this.capacidade) {
            this.pessoas++;
            console.log(`Uma pessoa entrou. Total: ${this.pessoas}`);
        } else {
            console.log("Elevador lotado! Não é possível entrar.");
        }
    }
    subir() {
        if (this.andarAtual < this.totalAndares) {
            this.andarAtual++;
            console.log(`Subindo... Andar atual: ${this.andarAtual}`);
        } else {
            console.log("Você já está no último andar!");
        }
    }
    descer() {
        if (this.andarAtual > 0) {
            this.andarAtual--;
            console.log(`Descendo... Andar atual: ${this.andarAtual}`);
        } else {
            console.log("Você já está no térreo!");
        }
    }
}

const predio = new Elevador(10, 2); // 10 andares, capacidade para 2 pessoas

predio.entrar();
predio.entrar();
predio.entrar(); // Deve avisar que está lotado
predio.subir();
predio.subir();
console.log(`Estado final do elevador -> Andar: ${predio.andarAtual}, Pessoas: ${predio.pessoas}`);
console.log("");