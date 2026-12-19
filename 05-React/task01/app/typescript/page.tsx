import CodeBlock from "@/components/CodeBlock";
import InlineCode from "@/components/InlineCode";

export default function TypescriptPage() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-6">
      <h1 className="text-3xl font-bold">Transpilação de TS para JS</h1>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">O que é transpilação?</h2>
        <p>
          Transpilar é traduzir código TypeScript (<InlineCode>.ts</InlineCode>) para JavaScript (<InlineCode>.js</InlineCode>).
          Navegadores e o Node.js só executam JavaScript, então o TypeScript
          precisa ser convertido antes de rodar.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Como transpilar um arquivo TypeScript</h2>
        <p>
          1 - Com o TypeScript já instalado, crie um arquivo exemplo, por exemplo <InlineCode>exemplo.ts</InlineCode>:
        </p>
        <CodeBlock
          titulo="exemplo.ts"
          codigo={`const mensagem: string = 'Olá TypeScript!';
console.log(mensagem);`}
        />
        <p>
          2 - No terminal, execute: <InlineCode>tsc exemplo.ts</InlineCode>. Isso gera o arquivo <InlineCode>exemplo.js</InlineCode> na mesma pasta.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Transpilar automaticamente</h2>
        <p>
          Para transpilação automática, use o modo “watch”:
        </p>
        <CodeBlock
          titulo="Terminal"
          codigo={`tsc -w`}
        />
        <p>
          Assim, qualquer alteração no arquivo <InlineCode>.ts</InlineCode> será automaticamente convertida para <InlineCode>.js</InlineCode>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Transpilação via configuração</h2>
        <p>
          Em projetos maiores, recomenda-se criar o <InlineCode>tsconfig.json</InlineCode> e executar:
        </p>
        <CodeBlock
          titulo="Terminal"
          codigo={`tsc`} 
        />
        <p>
          Isso transpila todos os arquivos <InlineCode>.ts</InlineCode> conforme as configurações do projeto.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Principais flags úteis</h2>
        <ul className="list-disc list-inside">
          <li><InlineCode>--target</InlineCode>: Define a versão do JavaScript de saída (ex: ES5, ES6).</li>
          <li><InlineCode>--outDir</InlineCode>: Especifica o diretório de saída para os arquivos <InlineCode>.js</InlineCode>.</li>
          <li><InlineCode>--watch</InlineCode> ou <InlineCode>-w</InlineCode>: Ativa o modo de observação para transpilação automática.</li>
          <li><InlineCode>--strict</InlineCode>: Habilita verificações rigorosas de tipo.</li>
        </ul>
        <p>
          A transpilação permite aproveitar toda a tipagem e ferramentas do TypeScript, mantendo compatibilidade total com o universo JavaScript.
        </p>
      </section>
    </main>
  )
}