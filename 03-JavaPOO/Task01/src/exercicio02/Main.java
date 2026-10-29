package exercicio02;

import java.util.Scanner;

public class Main {
    static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Veiculo [] frota = new Veiculo[2];

        // Preenchendo os dados
        for (int i = 0; i < frota.length; i++){
            System.out.println("--- Veiculo " + (i + 1) + " ---");
            System.out.println("Tipo: 1 - Carro | Tipo: 2 - Caminhão ");
            int tipo = sc.nextInt();
            sc.nextLine();

            System.out.println("Marca: ");
            String marca = sc.nextLine();

            System.out.println("Modelo: ");
            String modelo = sc.nextLine();

            System.out.println("Ano de fabricação: ");
            int ano = sc.nextInt();

            System.out.println("Preço Base: ");
            double preco = sc.nextDouble();
            sc.nextLine();

            if (tipo == 1){
                System.out.println("Quantidade de portas: ");
                int portas = sc.nextInt();

                System.out.println("Tem ar-condicionado? (true/false): ");
                boolean ar = sc.nextBoolean();
                sc.nextLine();

                frota[i] = new Carro(marca, modelo, ano, preco, portas, ar);
            } else {
                System.out.println("Capacidade de carga em toneladas: ");
                double carga = sc.nextDouble();

                System.out.println("Quantidade de eixos: ");
                int eixos = sc.nextInt();
                sc.nextLine();

                frota[i] = new Caminhao(marca, modelo, ano, preco, carga, eixos);
            }
        }

        // for para printar o resultado
        System.out.println(" === Frota === ");
        for (int i = 0; i < frota.length; i++) {
            System.out.println("Marca: " + frota[i].getMarca());
            System.out.println("Modelo: " + frota[i].getModelo());
            System.out.println("Ano de fabricação: " + frota[i].getAnoFabricacao());
            System.out.println("Preço base: " + frota[i].getPrecoBase());
            System.out.printf("Imposto: %.2f%n", frota[i].calcularImposto());
            System.out.println();
        }
        sc.close();
    }
}
