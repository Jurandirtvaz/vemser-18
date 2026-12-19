type CodeBlockProps = {
    titulo: string;
    codigo: string;
};

export default function CodeBlock({ titulo, codigo }: CodeBlockProps) {
    return (
        <figure className="rounded-lg overflow-hidden border border-slate-700">
            <figcaption className="bg-slate-800 text-slate-300 text-sm px-4 py-2">
                {titulo}
            </figcaption>
            <pre className="bg-slate-900 text-slate-100 p-4 overflow-x-auto text-sm">
                <code>{codigo}</code>
            </pre>
        </figure>
    );
}
