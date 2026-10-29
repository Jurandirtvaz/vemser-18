package exercicio06;

public class IngressoMeia extends Ingresso{

    private String documentoComprobatorio;
    private final double percentualDesconto = 0.5;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() - (getPrecoBase() * percentualDesconto);
    }
}
