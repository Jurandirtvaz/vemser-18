package exercicio06;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        ArrayList<Ingresso> ingressos = new ArrayList<>();

        int opcao = -1;

        // Repete ate o usuario digitar 0
        while (opcao != 0){
            System.out.println("1 - Ingresso VIP | 2 - Ingresso Meia | 0 - para sair");
            opcao = sc.nextInt();
            sc.nextLine();

            if (opcao == 1 || opcao == 2){
                System.out.println("Nome do evento: ");
                String evento = sc.nextLine();

                System.out.println("Preço Base: ");
                double preco = sc.nextDouble();
                sc.nextLine();

                if (opcao == 1) {
                    System.out.println("Valor do camarote: ");
                    double camarote = sc.nextDouble();

                    System.out.println("Tem open bar? (true/false): ");
                    boolean openBar = sc.nextBoolean();
                    sc.nextLine();

                    // Criando e adicionando o ingresso ao arraylist
                    ingressos.add(new IngressoVIP(evento, preco, camarote, openBar));
                } else {
                    System.out.println("Documento comprobatório: ");
                    String documento = sc.nextLine();

                    ingressos.add(new IngressoMeia(evento, preco, documento));
                }

                System.out.println("Ingresso cadastrado!");

            } else if (opcao != 0){
                System.out.println("Opção inválida");
            }
        }

        // for each para percorrer os ingressos e printar
        System.out.println("=== Ingressos ===");
        for (Ingresso ingresso : ingressos){
            System.out.println("Evento: " + ingresso.getNomeEvento());
            System.out.println("Preço base: " + ingresso.getPrecoBase());
            System.out.printf("Preço final: %.2f", ingresso.calcularPrecoFinal());
            System.out.println();
            System.out.println("-------------------------");
        }

        sc.close();
    }
}
