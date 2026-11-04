package exercicio03;

public class Mago extends Personagem {

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    @Override
    public void atacar (Personagem alvo) {
        int custo = 20;
        int dano = 30 + getNivel() * 2;

        if (this.mana >= custo){
            this.mana -= custo;
            System.out.println(getNome() + " lançou um ataque mágico em " + alvo.getNome());
            alvo.receberDano(dano);
        } else {
            System.out.println(getNome() + " não tem mana suficiente");
        }
    }
}
