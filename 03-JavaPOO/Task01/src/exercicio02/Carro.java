package exercicio02;

public class Carro extends Veiculo {

    private int qtdePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int qtdePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.qtdePortas = qtdePortas;
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto(){
        double percentual = 0.04;

        if(this.temArCondicionado){
            percentual += 0.01;
        }
        if (this.qtdePortas == 4){
            percentual += 0.005;
        } else {
            percentual += 0.002;
        }

        return getPrecoBase() * percentual;
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Quantidade de portas: " + qtdePortas);
        System.out.println("Ar-condicionado: " + (temArCondicionado ? "sim" : "não"));
    }
}
