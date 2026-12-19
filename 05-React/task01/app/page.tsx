import Card from "@/components/Card";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold mb-6">Estudos React e Next.js</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card titulo="TypeScript" descricao="Como o TS vira JS" href="/typescript" />
        <Card titulo="React com Vite" descricao="Como o React funciona com Vite" href="/react-vite" />
        <Card titulo="Next.js" descricao="Como o Next.js funciona" href="/nextjs" />
      </div>
    </main>
  );
}
