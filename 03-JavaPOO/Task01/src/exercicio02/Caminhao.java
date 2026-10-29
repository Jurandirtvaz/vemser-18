package exercicio02;

public class Caminhao extends Veiculo {

    private double capacidadeCargaToneladas;
    private int qtdeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int qtdeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.qtdeEixos = qtdeEixos;
    }

    @Override
    public double calcularImposto(){
        double percentual = 0.02;
        if (capacidadeCargaToneladas >= 40.00){
            percentual += 0.05;
        } else {
            percentual += 0.01;
        }

        if (qtdeEixos >= 4){
            percentual += 0.005;
        } else{
            percentual += 0.002;
        }

        return getPrecoBase() * percentual;
    }
}
