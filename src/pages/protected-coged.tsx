import ProtectedRoute from '@/lib/components/ProtectedRoute';

export default function ProtectedCoged() {
  return (
    <ProtectedRoute allowedRoles={['COGED']}>
      <div className="card">
        <h1>Página Protegida - COGED</h1>
        <p>Página protegida, somente quem tem permissão poderá ver esta frase.</p>
        <a href="/" className="link">
          Voltar para Home
        </a>
      </div>
    </ProtectedRoute>
  );
}