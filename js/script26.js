// 26. TRANSFERÊNCIA BANCÁRIA

class ContaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
    transferir(valor, contaDestino) {
        if (this.saldo >= valor) {
            this.saldo -= valor;
            contaDestino.saldo += valor;
            console.log(`Transferência de R$${valor} de ${this.titular} para ${contaDestino.titular} concluída.`);
        } else {
            console.log(`Transferência de R$${valor} falhou: Saldo insuficiente para ${this.titular}.`);
        }
    }
}

const contaDoPatrick = new ContaBancaria("Patrick", 500);
const contaDoAmigo = new ContaBancaria("Amigo", 100);

contaDoPatrick.transferir(200, contaDoAmigo);
console.log(`Saldo final Patrick: R$ ${contaDoPatrick.saldo}`);
console.log(`Saldo final Amigo: R$ ${contaDoAmigo.saldo}`);
console.log("");