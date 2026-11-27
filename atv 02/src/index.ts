import { Carro } from "./modules/Carro.js";
import { Moto } from "./modules/Moto.js";
import readline from 'readline-sync'

const objCarro = new Carro({
    placa: "ahaha",
    modelo: "eee",
    marca: "au",
    ano: 10,
    qntPortas: 5
});

const objMoto = new Moto({
    placa: "tonao",
    modelo: "ta nao oq",
    marca: "levanta",
    ano: 10,
    cilindradas: 6
});

console.log("\n ---- CADASTRO DE VEÍCULO ---- \n");
const escolha = readline.question("Voce tem um carro ou moto?\n")

if (escolha === "carro") {
    objCarro.setPlaca = readline.question("Qual a placa do carro? ");
    objCarro.setModelo = readline.question("Qual o modelo do carro? ");
    objCarro.setMarca = readline.question("Qual a marca do carro? ");
    objCarro.setAno = readline.questionInt("Qual o ano do carro? ");
    objCarro.qntPortas = readline.questionInt("Qual a quantidade de portas do carro? ");

    console.log("\n ---- DADOS DO CARRO ---- \n");
    objCarro.exibirExtrato();

} else if (escolha === "moto") {
    objMoto.setPlaca = readline.question("Qual a placa da moto? ");
    objMoto.setModelo = readline.question("Qual o modelo da moto? ");
    objMoto.setMarca = readline.question("Qual a marca da moto? ");
    objMoto.setAno = readline.questionInt("Qual o ano da moto? ");
    objMoto.cilindradas = readline.questionInt("Quantas cilindradas tem a moto? ");

    console.log("\n ---- DADOS DA MOTO ---- \n");
    objMoto.exibirExtrato();

} else {
    console.log("\nOpção inválida! Digite 'carro' ou 'moto'.");
}