import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-heading text-8xl font-bold text-white/10 mb-4">404</h1>
        <h2 className="font-heading text-2xl font-semibold text-white mb-4">Página não encontrada</h2>
        <p className="text-muted-foreground mb-8">A página que você está procurando não existe.</p>
        <Link href="/" className="primary-button px-6 py-3 rounded-xl font-heading font-semibold text-white text-sm inline-block">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
