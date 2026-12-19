import Card from "@/components/Card";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <Card titulo="TypeScript" descricao="Como o TS vira JS" href="/typescript" />
      <Card titulo="React com Vite" descricao="Como o React funciona com Vite" href="/react-vite" />
      <Card titulo="Next.js" descricao="Como o Next.js funciona" href="/nextjs" />
    </main>
  );
}
