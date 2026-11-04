package exercicio04;

public class ContaBancaria {

    private String titular;
    private String numConta;
    private double saldo;

    public ContaBancaria(String titular, String numConta, double saldo) {
        this.titular = titular;
        this.numConta = numConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public String getNumConta() {
        return numConta;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        } else {
            System.out.println("Valor de depósito inválido! Tente novamente");
        }
    }

    public void sacar(double valor) {
        if (valor <= 0){
            System.out.println("Valor de saque inválido");
        } else if (valor > this.saldo) {
            System.out.println("Saldo insuficiente para sacar!");
        } else {
            this.saldo -= valor;
        }
    }

    protected void debitar (double valor) {
        if (valor > 0) {
            this.saldo -= valor;
        }
    }
}
