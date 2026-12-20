import CodeBlock from "@/components/CodeBlock";
import InfoTable from "@/components/InfoTable";
import InlineCode from "@/components/InlineCode";

export default function ReactVitePage() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-8">
        <h1 className="text-3xl font-bold">Estrutura do React puro com Vite</h1>
        <p>
            O React é uma biblioteca JavaScript de código aberto, desenvolvida originalmente pelo Facebook
            (atual Meta), que tem como principal objetivo facilitar a criação de interfaces de usuário por
            meio de componentes reutilizáveis. O Vite, por sua vez, é uma ferramenta de desenvolvimento
            front-end que permite criar, executar e compilar aplicações de maneira rápida e eficiente.
            Quando utilizamos React com Vite, sem um framework adicional como Next.js, temos uma
            estrutura mais simples, na qual o desenvolvedor possui maior controle sobre a organização
            dos componentes, a navegação entre páginas e as dependências do projeto.
        </p>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">1. Estrutura de um projeto React com Vite</h2>
            <p>
                Para criar um projeto utilizando React e TypeScript, podemos executar o seguinte comando:
            </p>
            <CodeBlock
                titulo="Terminal"
                codigo={`npm create vite@latest meu-projeto -- --template react-ts`}
            />
        </section>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">2. React DOM</h2>
            <p>
                O React DOM é um pacote que funciona como uma ponte entre o React e o DOM (Document Object Model)
                do navegador. Ele é responsável por permitir que os componentes criados com React sejam exibidos
                e atualizados na página web.
            </p>
            <p>
                Quando ocorre uma alteração no estado de um componente, o React identifica quais mudanças são
                necessárias e atualiza o DOM de acordo com elas. Dessa forma, não é necessário recarregar toda
                a página para atualizar uma informação.
            </p>
            <h3 className="text-xl font-semibold">Principais funcionalidades</h3>
            <ul className="list-disc list-inside">
                <li>Renderizar componentes React no navegador.</li>
                <li>Atualizar os elementos da interface.</li>
                <li>Integrar o React com a estrutura HTML.</li>
                <li>Permitir a renderização de componentes no servidor.</li>
                <li>Gerenciar a raiz da aplicação.</li>
            </ul>
        </section>

        <section className="space-y-4">
            <h2 className="text-2xl font-semibold">3. React Router</h2>
            <p>
                O React Router é uma biblioteca de código aberto utilizada para gerenciar rotas e a navegação
                entre páginas de uma aplicação React.
            </p>
            <p>
                Sua principal função é permitir que diferentes componentes sejam exibidos de acordo com a URL
                acessada pelo usuário, possibilitando a navegação interna sem a necessidade de recarregar
                completamente a página. Essa característica é muito utilizada em aplicações SPA (Single Page
                Application), ou seja, aplicações de página única.
            </p>

            <h3 className="text-xl font-semibold">3.1. Versão</h3>
            <p>
                De acordo com o repositório oficial do GitHub e o npm, estas são as versões verificadas em
                19 de dezembro de 2026:
            </p>
            <InfoTable
                colunas={["Informação", "Descrição"]}
                linhas={[
                    ["Versão mais recente", "8.5.5"],
                    ["Data de lançamento", "16/12/2026"],
                    ["Versão principal anterior", "7.18.8"],
                    ["Pacote principal", "react-router"],
                    ["Licença", "MIT"],
                ]}
            />
            <p>
                A versão 8 estabelece como requisitos mínimos React 19, Node.js 22 e Vite 7 quando utilizado com Vite.
            </p>

            <h3 className="text-xl font-semibold">3.2. Fabricante e desenvolvedores</h3>
            <p>
                O React Router foi criado em 2014 pelos desenvolvedores Michael Jackson e Ryan Florence,
                que posteriormente também fundaram o Remix.
            </p>
            <p>
                Em 2022, o Remix foi adquirido pela Shopify, que passou a apoiar o desenvolvimento dessas
                tecnologias. Em 2025, o React Router adotou um modelo de governança aberta, permitindo uma
                maior participação da comunidade nas decisões sobre sua evolução.
            </p>
            <InfoTable
                colunas={["Informação", "Descrição"]}
                linhas={[
                    ["Criadores", "Michael Jackson e Ryan Florence"],
                    ["Ano de criação", "2014"],
                    ["Equipe responsável", "React Router / Remix"],
                    ["Empresa apoiadora", "Shopify"],
                    ["Modelo de desenvolvimento", "Open Source"],
                ]}
            />
            <p>
                É importante destacar que o React Router não foi desenvolvido originalmente pela Meta,
                apesar de fazer parte do ecossistema React.
            </p>

            <h3 className="text-xl font-semibold">3.3. Aplicação do React Router</h3>
            <p>
                O React Router pode ser utilizado em lojas virtuais, sistemas administrativos, plataformas
                educacionais, portfólios e outros sites que necessitam de navegação entre diferentes páginas.
                Suas principais funcionalidades são:
            </p>
            <ul className="list-disc list-inside">
                <li>Navegação sem recarregamento completo da página.</li>
                <li>Criação de rotas estáticas e dinâmicas.</li>
                <li>Criação de rotas aninhadas.</li>
                <li>Passagem de parâmetros pela URL.</li>
                <li>Redirecionamento entre páginas.</li>
                <li>Criação de páginas de erro 404.</li>
            </ul>

            <h3 className="text-xl font-semibold">3.4. Instalação e utilização no Vite</h3>
            <p>Primeiramente, precisamos instalar a biblioteca:</p>
            <CodeBlock
                titulo="Bash"
                codigo={`npm install react-router`}
            />
            <p>
                No arquivo <InlineCode>main.tsx</InlineCode>, adicionamos o{" "}
                <InlineCode>BrowserRouter</InlineCode>:
            </p>
            <CodeBlock
                titulo="src/main.tsx"
                codigo={`import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)`}
            />
            <p>
                Em seguida, no arquivo <InlineCode>App.tsx</InlineCode>, podemos definir as rotas da aplicação:
            </p>
            <CodeBlock
                titulo="src/App.tsx"
                codigo={`import { Routes, Route, Link } from 'react-router'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
        <Link to="/contato">Contato</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Início</h1>} />
        <Route path="/sobre" element={<h1>Sobre</h1>} />
        <Route path="/contato" element={<h1>Contato</h1>} />
      </Routes>
    </>
  )
}

export default App`}
            />
        </section>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">4. Diferença entre React, Vite, React DOM e React Router</h2>
            <InfoTable
                colunas={["Tecnologia", "Responsabilidade"]}
                linhas={[
                    ["React", "Criar componentes e interfaces."],
                    ["Vite", "Executar e compilar a aplicação."],
                    ["React DOM", "Renderizar a interface no navegador."],
                    ["React Router", "Gerenciar rotas e navegação."],
                ]}
            />
        </section>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">5. Conclusão</h2>
            <p>
                A utilização do React com Vite proporciona um ambiente de desenvolvimento rápido, organizado
                e flexível. O React DOM é responsável pela integração dos componentes com o navegador,
                enquanto o React Router permite gerenciar a navegação entre diferentes páginas da aplicação.
                Juntas, essas tecnologias facilitam o desenvolvimento de aplicações web modernas, dinâmicas
                e de fácil manutenção.
            </p>
        </section>
    </main>
  );
}
