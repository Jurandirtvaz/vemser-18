package exercicio03;

public class Main {
    static void main(String[] args) {

        Guerreiro guerreiro = new Guerreiro("Darius", 100, 5, 10);
        Mago mago = new Mago("Gandalf", 80, 5, 60);
        Arqueiro arqueiro = new Arqueiro("Legolas", 90, 5);

        // Mago ataca o guerreiro com ataque especial
        System.out.println("Vida do Darius antes: " + guerreiro.getVida());
        mago.ataqueEspecial(guerreiro);
        System.out.println("Vida do Darius depois: " + guerreiro.getVida());

        System.out.println(); // só pra pular linha

        // Arqueiro ataca o mago 10x
        for (int i = 1; i <= 10; i++){
            System.out.println("Ataque " + i + " do arqueiro");
            arqueiro.atacar(mago);
        }
        System.out.println("Vida do Gandalf: " + mago.getVida());

        System.out.println();

        // Guerreiro ataca o arqueiro
        guerreiro.atacar(arqueiro);
        System.out.println("Vida do Legolas: " + arqueiro.getVida());
    }
}
