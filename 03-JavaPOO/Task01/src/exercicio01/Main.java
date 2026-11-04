package exercicio01;

public class Main {
    public static void main(String[] args) {

        Produto[] produtos = {
                new ProdutoFisico("Sofá", 1600.00, 500.00, 0.10),
                new ProdutoDigital("Filme", 16.90, 500.00),
                new ProdutoPromocional("Cama Queen", 2500.00, 10)
        };

        for (Produto produto : produtos) {
            produto.exibirDados();
            System.out.println();
        }
    }
}
