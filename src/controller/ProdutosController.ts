import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutosController implements ProdutoRepository {
    private listaProdutos: Array<Produto> = new Array<Produto>()
    procurarProdutoPorId(id: number): void {
        throw new Error("Method not implemented.");
    }
    listarTodosProdutos(): void {
        throw new Error("Method not implemented.");
    }
    cadastrarProdutos(produto: Produto): void {
        throw new Error("Method not implemented.");
    }
    atualizarProdutos(produto: Produto): void {
        throw new Error("Method not implemented.");
    }
    deletarProduto(id: number): void {
        throw new Error("Method not implemented.");
    }
}

    import { Produto } from "../model/Produto";
    import { ProdutoRepository } from "../repository/ProdutoRepository";

    export class ProdutosController implements ProdutoRepository {

        private
    }