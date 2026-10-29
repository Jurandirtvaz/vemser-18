package exercicio05;

import java.util.Scanner;

public class Main {
    static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        Imovel[] portfolio = new Imovel[2];

        // for para preencher os dados
        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("--- Imovel " + (i + 1) + " ---");
            System.out.println("Tipo: 1 - Apartamento | Tipo: 2 - Casa");
            int tipo = sc.nextInt();
            sc.nextLine();

            System.out.println("Endereço: ");
            String endereco = sc.nextLine();

            System.out.println("Área total em m2: ");
            double area = sc.nextDouble();

            System.out.println("Valor base do alguel: ");
            double aluguel = sc.nextDouble();
            sc.nextLine();

            if (tipo == 1) {
                System.out.println("Número do andar: ");
                int andar = sc.nextInt();

                System.out.println("Valor do condomínio: ");
                double condominio = sc.nextDouble();
                sc.nextLine();

                portfolio[i] = new Apartamento(endereco, area, aluguel, andar, condominio);
            } else {
                System.out.println("Tamanho do quintal em m2: ");
                double quintal = sc.nextDouble();

                System.out.println("Possui piscina? (true/false)");
                boolean piscina = sc.nextBoolean();
                sc.nextLine();

                portfolio[i] = new Casa(endereco, area, aluguel, quintal, piscina);
            }
        }

        // percorrer o array imprimindo
        for (int i = 0; i < portfolio.length; i++){
            System.out.println("Endereço: " + portfolio[i].getEndereco());
            System.out.println("Área total: " + portfolio[i].getAreaTotal());
            System.out.println("Aluguel base: " + portfolio[i].getValorBaseAluguel());
            System.out.printf("Valor total da locação: %.2f", portfolio[i].calcularValorTotalLocacao());
            System.out.println();
        }
        sc.close();
    }
}
