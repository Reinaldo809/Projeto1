import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Games Universo                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar produto                         ");
        console.log("            2 - Listar todas os produtos             ");
        console.log("            3 - Buscar produto por id             ");
        console.log("            4 - Atualizar Dados do produto            ");
        console.log("            5 - Apagar produto                        ");
        console.log("            6 - Sair                               ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nGamesUniverso - Jogue com qualidade!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCriar produto\n\n");

                break;
            case 2:
                console.log("\n\nListar todos os produtos\n\n");

                break;
            case 3:
                console.log("\n\nConsultar dados do produto - por id\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar dados do produto\n\n");

                break;
            case 5:
                console.log("\n\nApagar um produto\n\n");

                break;
            
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}

/* Função com os dados da pessoa desenvolvedora */

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Reinaldo ");
    console.log("Generation Brasil - generation@generation.org");
    console.log("github.com/Reinaldo809");
    console.log("*****************************************************");
}

main();