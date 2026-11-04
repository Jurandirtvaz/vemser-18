package exercicio03;

public class Main {
    static void main(String[] args) {

        Personagem guerreiro = new Guerreiro("Darius", 100, 5, 10);
        Personagem mago = new Mago("Gandalf", 80, 5, 60);
        Personagem arqueiro = new Arqueiro("Legolas", 90, 5);

        // Mago ataca o guerreiro com ataque especial
        System.out.println("Vida do Darius antes: " + guerreiro.getVida());
        mago.atacar(guerreiro);
        System.out.println("Vida do Darius depois: " + guerreiro.getVida());

        System.out.println(); // só pra pular linha

        // Arqueiro ataca o mago
        System.out.println("Vida do Gandalf antes: " + mago.getVida());
        arqueiro.atacar(mago);
        System.out.println("Vida do Gandalf depois: " + mago.getVida());

        System.out.println();

        // Guerreiro ataca o arqueiro
        guerreiro.atacar(arqueiro);
        System.out.println("Vida do Legolas: " + arqueiro.getVida());
    }
}
