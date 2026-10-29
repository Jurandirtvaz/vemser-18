package exercicio01;

public class ProdutoDigital extends Produto {

    private double tamanhoArquivoMb;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMb) {
        super(nome, precoBase);
        this.tamanhoArquivoMb = tamanhoArquivoMb;
    }

    @Override
    public double calcularPrecoFinal() {
        double taxaPorMb = this.tamanhoArquivoMb * 0.01;
        return getPrecoBase() + taxaPorMb;
    }
}
