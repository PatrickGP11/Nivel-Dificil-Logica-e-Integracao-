// 25. OVERRIDE COMPLEXO (Polimorfismo)
// ==========================================
class Funcionario {
    constructor(nome, salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }
    calcularSalario() { return this.salarioBase; }
}

class Vendedor extends Funcionario {
    constructor(nome, salarioBase, comissao) {
        super(nome, salarioBase);
        this.comissao = comissao;
    }
    calcularSalario() { return this.salarioBase + this.comissao; }
}

class Director extends Funcionario {
    constructor(nome, salarioBase, bonusFixo) {
        super(nome, salarioBase);
        this.bonusFixo = bonusFixo;
    }
    calcularSalario() { return this.salarioBase + this.bonusFixo; }
}

const vend = new Vendedor("Carlos", 2000, 800);
const dir = new Director("Mariana", 8000, 4000);

console.log(`Salário Vendedor ${vend.nome}: R$ ${vend.calcularSalario()}`);
console.log(`Salário Diretor ${dir.nome}: R$ ${dir.calcularSalario()}`);
console.log("");