package exercicio01;

public class Main {
    public static void main(String[] args) {

        Produto produtoFisico = new ProdutoFisico("Sofá", 1600.00, 500.00, 0.10);
        Produto produtoDigital = new ProdutoDigital("Filme", 16.90, 500.00);
        Produto produtoPromocional = new ProdutoPromocional("Cama Queen", 2500.00, 10);


        System.out.println(produtoFisico.getNome() + ": " + produtoFisico.calcularPrecoFinal());
        System.out.println(produtoDigital.getNome() + ": " + produtoDigital.calcularPrecoFinal());
        System.out.println(produtoPromocional.getNome() + ": " + produtoPromocional.calcularPrecoFinal());

    }
}
