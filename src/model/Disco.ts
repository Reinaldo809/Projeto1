import { Produto } from "./Produto";

export class Disco extends Produto {

    private _midia: string

    constructor (id: number, tipoDoJogo: number, nomeDoJogo: string, midia: string) {
        super (id, tipoDoJogo, nomeDoJogo)
        this._midia = midia
    }


    public get midia (): string {
        return this._midia
    }
    public set midia (midia: string) {
        this._midia = midia
    }


    public visualizar(): void {
      super.visualizar()
      console.log("Midia do disco: " + this.midia)

    }

}