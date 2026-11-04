package exercicio06;

public class IngressoMeia extends Ingresso{

    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() - (getPrecoBase() * percentualDesconto / 100);
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Documento comprobatório: " + documentoComprobatorio);
        System.out.println("Desconto: " + percentualDesconto + "%");
    }
}
