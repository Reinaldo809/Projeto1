import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    procurarProdutoPorId(id: number): void
    listarTodosProdutos(): void
    cadastrarProdutos(produto: Produto): void
    atualizarProdutos(produto: Produto): void
    deletarProduto(id: number): void
}