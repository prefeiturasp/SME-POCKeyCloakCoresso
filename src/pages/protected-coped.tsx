import ProtectedRoute from '@/lib/components/ProtectedRoute';

export default function ProtectedCoped() {
  return (
    <ProtectedRoute allowedRoles={['COPED']}>
      <div className="card">
        <h1>PPágina Protegida - COPED</h1>
        <p>Página protegida, somente quem tem permissão poderá ver esta frase.</p>
        <a href="/" className="link">
          Voltar para Home
        </a>
      </div>
    </ProtectedRoute>
  );
}