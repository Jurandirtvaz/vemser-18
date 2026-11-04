package exercicio05;

public class Imovel {

    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public String getEndereco() {
        return endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public double calcularValorTotalLocacao(){
        return this.valorBaseAluguel;
    }

    public void exibirDados() {
        System.out.println("Endereço: " + endereco);
        System.out.println("Área total: " + areaTotal);
        System.out.println("Aluguel base: " + valorBaseAluguel);
        System.out.printf("Valor total da locação: %.2f%n", calcularValorTotalLocacao());
    }
}
