// 28. SISTEMA DE ESTACIONAMENTO

class Estacionamento {
    constructor(vagasTotais) {
        this.vagasTotais = vagasTotais;
        this.carros = [];
    }
    estacionar(carro) {
        if (this.carros.length < this.vagasTotais) {
            this.carros.push(carro);
            return true;
        }
        return false;
    }
}

const rotativo = new Estacionamento(2); // Apenas 2 vagas livres
console.log("Estacionou carro 1?", rotativo.estacionar("Gol")); // true
console.log("Estacionou carro 2?", rotativo.estacionar("Civic")); // true
console.log("Estacionou carro 3?", rotativo.estacionar("Uno")); // false (Lotado!)
console.log("");