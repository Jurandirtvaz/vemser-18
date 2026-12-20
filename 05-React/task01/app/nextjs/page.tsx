import CodeBlock from "@/components/CodeBlock";
import InfoTable from "@/components/InfoTable";
import InlineCode from "@/components/InlineCode";

export default function NextjsPage() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-8">
        <h1 className="text-3xl font-bold">Estrutura do framework Next.js</h1>
        <p>
            O Next.js é um framework de código aberto construído sobre o React. Enquanto o React puro com
            Vite cuida apenas da interface, o Next.js já traz roteamento, renderização no servidor,
            otimização de imagens e fontes, e uma estrutura de pastas definida. Com isso, o desenvolvedor
            gasta menos tempo configurando o projeto e mais tempo construindo as páginas.
        </p>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">1. Visão geral e criação do projeto</h2>
            <p>Dados do Next.js, conferidos no npm em 20 de dezembro de 2026:</p>
            <InfoTable
                colunas={["Informação", "Descrição"]}
                linhas={[
                    ["Versão mais recente", "16.5.3"],
                    ["Mantido por", "Vercel"],
                    ["Pacote principal", "next"],
                    ["Licença", "MIT"],
                    ["Node.js mínimo", "20.9"],
                ]}
            />
            <p>Para criar um projeto, usamos o comando:</p>
            <CodeBlock
                titulo="Terminal"
                codigo={`npx create-next-app@latest meu-projeto`}
            />
            <p>
                O assistente pergunta se queremos TypeScript, Tailwind CSS e o App Router. Este site foi criado
                com as três opções.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-2xl font-semibold">2. App Router</h2>
            <p>
                O App Router é o roteador atual do Next.js. Ele usa a pasta <InlineCode>app/</InlineCode>, e
                cada pasta com um arquivo <InlineCode>page.tsx</InlineCode> vira uma rota da aplicação. Ele é
                baseado em recursos novos do React, como Server Components, Suspense e Server Functions.
            </p>
            <CodeBlock
                titulo="Estrutura de pastas"
                codigo={`app/
├── layout.tsx          # layout raiz, vale para todas as páginas
├── page.tsx            # rota /
├── typescript/
│   └── page.tsx        # rota /typescript
└── nextjs/
    └── page.tsx        # rota /nextjs`}
            />
            <h3 className="text-xl font-semibold">Arquivos especiais</h3>
            <ul className="list-disc list-inside">
                <li><InlineCode>page.tsx</InlineCode>: o conteúdo da rota, que a deixa acessível pela URL.</li>
                <li><InlineCode>layout.tsx</InlineCode>: estrutura compartilhada, como Header e Footer. Ele não recarrega ao trocar de página.</li>
                <li><InlineCode>loading.tsx</InlineCode>: tela exibida enquanto a página carrega.</li>
                <li><InlineCode>error.tsx</InlineCode>: tela exibida quando acontece um erro na rota.</li>
                <li><InlineCode>route.ts</InlineCode>: cria endpoints de API dentro da pasta da rota.</li>
            </ul>
            <p>
                A navegação entre páginas é feita com o componente <InlineCode>Link</InlineCode>, importado de{" "}
                <InlineCode>next/link</InlineCode>. Ele troca de página sem recarregar o site inteiro.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-2xl font-semibold">3. Pages Router</h2>
            <p>
                O Pages Router foi o roteador principal do Next.js antes da versão 13. Ele usa a pasta{" "}
                <InlineCode>pages/</InlineCode>, onde cada arquivo vira uma rota. Ele ainda é suportado nas
                versões novas, mas a recomendação oficial é usar o App Router.
            </p>
            <CodeBlock
                titulo="Estrutura de pastas"
                codigo={`pages/
├── _app.tsx            # envolve todas as páginas
├── _document.tsx       # personaliza o HTML da página
├── index.tsx           # rota /
├── sobre.tsx           # rota /sobre
└── api/
    └── ola.ts          # endpoint /api/ola`}
            />
            <p>
                Nele, os dados da página são buscados com funções especiais exportadas pelo arquivo:
            </p>
            <ul className="list-disc list-inside">
                <li><InlineCode>getStaticProps</InlineCode>: busca os dados uma vez, na hora do build.</li>
                <li><InlineCode>getServerSideProps</InlineCode>: busca os dados a cada requisição.</li>
            </ul>
            <CodeBlock
                titulo="pages/sobre.tsx"
                codigo={`export async function getStaticProps() {
  return { props: { nome: 'Next.js' } }
}

export default function Sobre({ nome }: { nome: string }) {
  return <h1>Sobre o {nome}</h1>
}`}
            />

            <h3 className="text-xl font-semibold">App Router x Pages Router</h3>
            <InfoTable
                colunas={["Característica", "App Router x Pages Router"]}
                linhas={[
                    ["Pasta", "app/ x pages/"],
                    ["Arquivo da rota", "page.tsx dentro da pasta x o próprio arquivo"],
                    ["Layout compartilhado", "layout.tsx x _app.tsx e _document.tsx"],
                    ["Busca de dados", "async/await no componente x getStaticProps e getServerSideProps"],
                    ["Componentes", "Server Components por padrão x componentes renderizados também no navegador"],
                ]}
            />
        </section>

        <section className="space-y-4">
            <h2 className="text-2xl font-semibold">4. Server Components e Client Components</h2>
            <p>
                No App Router, layouts e páginas são <strong>Server Components</strong> por padrão. Eles são
                executados no servidor, e o navegador recebe o resultado já pronto, com menos JavaScript.
                Quando precisamos de interatividade, usamos <strong>Client Components</strong>, que são
                marcados com a diretiva <InlineCode>&quot;use client&quot;</InlineCode> no topo do arquivo.
            </p>

            <h3 className="text-xl font-semibold">Quando usar cada um</h3>
            <InfoTable
                colunas={["Server Component", "Client Component"]}
                linhas={[
                    ["Busca dados em banco ou API", "Usa estado, como useState"],
                    ["Usa chaves e segredos sem expor ao navegador", "Usa eventos, como onClick"],
                    ["Envia menos JavaScript ao navegador", "Usa useEffect"],
                    ["Carrega o conteúdo mais rápido", "Usa APIs do navegador, como window e localStorage"],
                ]}
            />

            <h3 className="text-xl font-semibold">Exemplo</h3>
            <p>
                O componente de página é um Server Component. O botão precisa de estado, então fica em um
                arquivo separado, marcado como Client Component:
            </p>
            <CodeBlock
                titulo="components/Contador.tsx"
                codigo={`'use client'

import { useState } from 'react'

export default function Contador() {
  const [valor, setValor] = useState(0)

  return (
    <button onClick={() => setValor(valor + 1)}>
      Cliques: {valor}
    </button>
  )
}`}
            />
            <CodeBlock
                titulo="app/page.tsx (Server Component)"
                codigo={`import Contador from '@/components/Contador'

export default function Home() {
  return (
    <main>
      <h1>Página renderizada no servidor</h1>
      <Contador />
    </main>
  )
}`}
            />
            <p>
                Neste site, o <InlineCode>Header</InlineCode>, o <InlineCode>Footer</InlineCode> e o{" "}
                <InlineCode>Card</InlineCode> são Server Components, porque não usam estado nem eventos.
                Um Server Component pode importar e renderizar um Client Component, e pode passar dados
                para ele por props.
            </p>
        </section>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">5. Diferença entre React com Vite e Next.js</h2>
            <InfoTable
                colunas={["Característica", "React com Vite x Next.js"]}
                linhas={[
                    ["Tipo", "Biblioteca com ferramenta de build x framework completo"],
                    ["Rotas", "React Router, configurado no código x pastas dentro de app/"],
                    ["Renderização", "No navegador (SPA) x servidor e navegador"],
                    ["Estrutura do projeto", "Livre x definida pelo framework"],
                ]}
            />
        </section>

        <section className="space-y-2">
            <h2 className="text-2xl font-semibold">6. Conclusão</h2>
            <p>
                O Next.js reúne o React e as ferramentas que um projeto web costuma precisar. O App Router,
                com Server Components por padrão, é a forma recomendada de criar aplicações novas, e o Pages
                Router continua disponível para projetos antigos. Saber quando usar um Server Component e
                quando usar um Client Component é a base para criar páginas rápidas e interativas.
            </p>
        </section>
    </main>
  );
}
