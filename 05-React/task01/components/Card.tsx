import Link from "next/link";

type CardProps = {
    titulo: string;
    descricao: string;
    href: string;
};

export default function Card({ titulo, descricao, href }: CardProps) {
    return (
        <Link href={href} className="block rounded-lg border p-4 hover:shadow-md">
            <h2 className="text-lg font-semibold">{titulo}</h2>
            <p className="text-slate-600">{descricao}</p>
        </Link>
    );
}