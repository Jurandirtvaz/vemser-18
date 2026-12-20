import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-slate-900 text-white p-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
                Estudos React e Next.js
            </Link>

            <nav className="flex gap-4">
                <Link href="/typescript" className="hover:text-sky-400">
                    TypeScript
                </Link>
                <Link href="/react-vite" className="hover:text-sky-400">
                    React com Vite
                </Link>
                <Link href="/nextjs" className="hover:text-sky-400">
                    Next.js
                </Link>
            </nav>
        </header>
    );
}