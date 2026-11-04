package exercicio06;

public class IngressoVIP extends Ingresso{

    private double valorCamarote;
    private boolean temOpenBar;
    private final double valorOpenBar = 120.00;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal(){
        if(temOpenBar){
            return getPrecoBase() + this.valorCamarote + valorOpenBar;
        } else {
            return getPrecoBase() + this.valorCamarote;
        }
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Valor do camarote: " + valorCamarote);
        System.out.println("Open bar: " + (temOpenBar ? "sim" : "não"));
    }
}
