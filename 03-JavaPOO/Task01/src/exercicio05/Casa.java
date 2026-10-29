package exercicio05;

public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao(){
        if(this.possuiPiscina){
            return getValorBaseAluguel() + (getValorBaseAluguel() * 0.10);
        } else {
            return getValorBaseAluguel();
        }
    }
}
