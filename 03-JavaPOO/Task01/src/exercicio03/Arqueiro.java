package exercicio03;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar (Personagem alvo) {
        int dano = 10 + getNivel() * 2;

        if (Math.random() < 0.2) {
            dano *= 2;
            System.out.println(getNome() + " acertou um golpe crítico");
        }

        System.out.println(getNome() + " atacou " + alvo.getNome());
        alvo.receberDano(dano);
    }
}
