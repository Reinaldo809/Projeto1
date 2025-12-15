import { Produto } from "./Produto";

export class Cartucho extends Produto {

    private _bits: number

    constructor (id: number, tipoDoJogo: number, nomeDoJogo: string, bits: number) {
        super(id, tipoDoJogo, nomeDoJogo)
        this._bits = bits
    }


    public get bits (): number {
        return this._bits
    }

    public set bits (bits: number) {
        this._bits = bits
    }


    public visualizar(): void {
        super.visualizar()
        console.log("taxa de bits: " + this.bits)
    }
}
