import { MotoProps } from "../interfaces/Veiculos.props.js";
import { Veiculo } from "./Veiculo.js";

export class Moto extends Veiculo<MotoProps> {

    constructor(protected props: MotoProps) {
        super(props);
    }

    public get cilindradas(): number {
        return this.props.cilindradas;
    }

    public set cilindradas(novasCilindradas: number) {
        if (novasCilindradas <= 0) {
            console.log("\nERRO: As cilindradas devem ser maiores que zero!");
            return;
        }
        this.props.cilindradas = novasCilindradas;
    }

    public exibirExtrato(): void {
        console.log(`Placa: ${this.getplaca}`);
        console.log(`Modelo: ${this.getModelo}`);
        console.log(`Marca: ${this.getMarca}`);
        console.log(`Ano: ${this.getAno}`);
        console.log(`Cilindradas: ${this.cilindradas}`);
    }
}