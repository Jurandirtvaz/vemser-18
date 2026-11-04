package exercicio01;

public class ProdutoPromocional extends Produto {

    private double desconto;

    public ProdutoPromocional(String nome, double precoBase, double desconto) {
        super(nome, precoBase);
        this.desconto = desconto;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - (getPrecoBase() * desconto / 100);
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.printf("Desconto: %.2f%%%n", desconto);
    }
}
