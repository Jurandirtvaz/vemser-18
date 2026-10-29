package exercicio04;

public class Main {
    static void main(String[] args) {

        ContaCorrente corrente = new ContaCorrente("João", "001", 100.00, 500.00);
        ContaPoupanca poupanca = new ContaPoupanca("Maria", "002", 1000.00);

        // Conta corrente
        System.out.println("--- Conta corrente com saldo de 100 e limite de 500 ---");
        corrente.sacar(400);
        System.out.println("Saldo após sacar 400: " + corrente.getSaldo());

        // Saque acima do limite
        corrente.sacar(300);
        System.out.println("Saldo após tentar sacar 300: " + corrente.getSaldo());

        // Depósito na conta corrente
        corrente.depositar(1000);
        System.out.println("Saldo após depositar 1000: " + corrente.getSaldo());

        System.out.println("=================================");

        // Poupanca
        System.out.println("--- Conta poupanca com saldo de 1000 ---");
        poupanca.sacar(200);
        System.out.println("Saldo após sacar 200: " + poupanca.getSaldo());

        // saque maior que o saldo (tem que dar erro)
        poupanca.sacar(3000);
        System.out.println("Saldo após tentar sacar 5000: " + poupanca.getSaldo());

        // rendimento da poupanca
        poupanca.renderRendimento(0.5);
        System.out.println("Saldo após render 0.5%: " + poupanca.getSaldo());
    }
}
