type CodeBlockProps = {
    titulo: string;
    codigo: string;
};

export default function CodeBlock({ titulo, codigo }: CodeBlockProps) {
    return (
        <figure className="rounded-xl overflow-hidden bg-neutral-700">
            <figcaption className="bg-neutral-800 text-neutral-200 text-sm font-medium px-4 py-2">
                {titulo}
            </figcaption>
            <pre className="text-neutral-100 p-4 overflow-x-auto text-sm font-mono">
                <code>{codigo}</code>
            </pre>
        </figure>
    );
}