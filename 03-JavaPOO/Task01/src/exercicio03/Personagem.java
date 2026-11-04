package exercicio03;

public class Personagem {

    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void receberDano(int dano){
        if (this.vida == 0) {
            return;
        }

        this.vida -= dano;

        if (this.vida <= 0){
            this.vida = 0;
            System.out.println(this.nome + " foi derrotado!");
        }
    }

    public void atacar (Personagem alvo){
        System.out.println(this.nome + " atacou " + alvo.getNome());
        int dano = 5 + this.nivel * 2;
        alvo.receberDano(dano);
    }
}
