package exercicio03;

public class Arqueiro extends Personagem {

    private int contAtaques = 0;

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar (Personagem alvo) {
        int dano = 15;
        this.contAtaques++;

        if(this.contAtaques % 10 == 0) {
            dano *= 2;
            System.out.println(getNome() + " acertou um golpe crítico");
        }

        System.out.println(getNome() + " atacou " + alvo.getNome());
        alvo.receberDano(dano);
    }
}
