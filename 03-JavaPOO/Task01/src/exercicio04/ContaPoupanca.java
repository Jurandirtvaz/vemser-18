package exercicio04;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, String numConta, double saldo) {
        super(titular, numConta, saldo);
    }

    public void renderRendimento(double taxa) {
        if (getSaldo() > 0) {
          double rendimento = getSaldo() * taxa/100;
          depositar(rendimento);
        }

    }
}
