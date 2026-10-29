package exercicio04;

public class ContaCorrente extends ContaBancaria {

    private double limiteChequeEspecial;

    public ContaCorrente(String titular, String numConta, double saldo, double limiteChequeEspecial) {
        super(titular, numConta, saldo);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor <= 0) {
            System.out.println("Valor de saque inválido");
        } else if (valor > getSaldo() + this.limiteChequeEspecial){
            System.out.println("Limite do cheque especial excedido!");
        } else {
            debitar(valor);
        }
    }
}
