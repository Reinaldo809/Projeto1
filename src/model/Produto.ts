export abstract class Produto {

    private _id: number;
    private _tipoDoJogo: number;
    private _nomeDoJogo: string;

    constructor(id: number, tipoDoJogo: number, nomeDoJogo: string) {
        this._id = id;
        this._tipoDoJogo = tipoDoJogo;
        this._nomeDoJogo = nomeDoJogo;
    }

    //get
    public get id(): number {
        return this._id
    }
    
    public get tipoDoJogo(): number {
        return this._tipoDoJogo
    }

    public get nomeDoJogo(): string {
        return this._nomeDoJogo
    }

    //set
    public set id(id: number) {
        this._id = id
    }
    public set tipoDoJogo(tipoDoJogo: number) {
        this._tipoDoJogo = tipoDoJogo
    }
    public set nomeDoJogo(nomeDoJogo: string) {
        this._nomeDoJogo = nomeDoJogo
    }


    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipoDoJogo) {
            case 1:
                tipo = "Cartucho";
                break;
            case 2:
                tipo = "Disco";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Id do Produto: " + this._id);
        console.log("Tipo do Jogo: " + tipo);
        console.log("Nome do Jogo: " + this._nomeDoJogo);

    }

}