package exercicio01;

public class ProdutoFisico extends Produto{

    private double peso;

    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    @Override
    public double calcularPrecoFinal(){
        double frete = this.peso * this.taxaFrete;
        return getPrecoBase() + frete;
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.printf("Peso: %.2f%n", peso);
        System.out.printf("Taxa de frete: %.2f%n", taxaFrete);
    }
}
