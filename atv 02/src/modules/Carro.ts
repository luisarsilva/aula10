import { CarroProps } from "../interfaces/Veiculos.props.js";
import { Veiculo } from "./Veiculo.js";
export class Carro extends Veiculo<CarroProps> {

    constructor(protected props: CarroProps) {
        super(props);
    }

    public get qntPortas(): number {
        return this.props.qntPortas;
    }

    public set qntPortas(novoQntPortas: number) {
        if (novoQntPortas < 0) {
            console.log("\nERRO: O número de portas não pode ser negativo!");
            return;
        }
        this.props.qntPortas = novoQntPortas;
    }

    public exibirExtrato(): void {
        console.log(`Placa: ${this.getplaca}`);
        console.log(`Modelo: ${this.getModelo}`);
        console.log(`Marca: ${this.getMarca}`);
        console.log(`Ano: ${this.getAno}`);
        console.log(`Quantidade de portas: ${this.qntPortas}`);
    }
}