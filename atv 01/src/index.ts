import { ContaCorrente } from "./models/ContaCorrente.js";
import { ContaPoupanca } from "./models/ContaPoupanca.js";
import { ContaBancaria } from "./models/ContaBancaria.js";

console.log("=== SISTEMA DA LOJA ===");

const contaCorrente = new ContaCorrente({
    numero: "111.222.333-44",
    titular: "Carlos Silva",
    agencia: "11999999999",
    saldo: 10000,
    limite: 1000
});

const contaPoupanca = new ContaPoupanca({
    numero: "111.222.333-44",
    titular: "Carlos Silva",
    agencia: "11999999999",
    saldo: 10000,
    taxaAniversario: 10
});

contaCorrente.sacar(200);
contaCorrente.depositar(3000);

contaPoupanca.sacar(100);
contaPoupanca.depositar(2000);

console.log("\n--- DEMONSTRAÇÃO DE POLIMORFISMO ---");

const bancoDeDados: ContaBancaria[] = [contaCorrente, contaPoupanca];

for (const conta of bancoDeDados) {
    conta.exibirExtrato();
}




