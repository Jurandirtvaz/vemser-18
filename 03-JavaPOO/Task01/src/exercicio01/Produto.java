package exercicio01;

public class Produto {

    private String nome;

    private double precoBase;

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        setPrecoBase(precoBase);
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void setPrecoBase(double precoBase) {
        if (precoBase >= 0) {
            this.precoBase = precoBase;
        } else {
            System.out.println("Preço base inválido, valor não alterado.");
        }
    }

    public double calcularPrecoFinal(){
        return this.precoBase;
    }

    public void exibirDados() {
        System.out.println("Produto: " + nome);
        System.out.printf("Preço base: R$ %.2f%n", precoBase);
        System.out.printf("Preço final: R$ %.2f%n", calcularPrecoFinal());
    }
}
