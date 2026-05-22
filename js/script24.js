// 24. GESTÃO DE FROTA

class Veiculo {
    constructor(modelo, placa, precisaManutencao) {
        this.modelo = modelo;
        this.placa = placa;
        this.precisaManutencao = precisaManutencao;
    }
}

class Empresa {
    constructor() { this.frota = []; }
    adicionarVeiculo(veiculo) { this.frota.push(veiculo); }
    listarParaManutencao() {
        return this.frota.filter(v => v.precisaManutencao);
    }
}

const minhaEmpresa = new Empresa();
minhaEmpresa.adicionarVeiculo(new Veiculo("Caminhão Scania", "ABC-1234", true));
minhaEmpresa.adicionarVeiculo(new Veiculo("Van Ducato", "XYZ-5678", false));
minhaEmpresa.adicionarVeiculo(new Veiculo("Carro Sedan", "KJM-9012", true));

const paradosParaManutencao = minhaEmpresa.listarParaManutencao();
console.log("Veículos que precisam de manutenção:", paradosParaManutencao.map(v => v.modelo));
console.log("");