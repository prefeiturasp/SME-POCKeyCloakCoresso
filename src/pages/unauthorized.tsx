export default function Unauthorized() {
  return (
    <div className="card">
      <h1>Não autorizado</h1>
      <p>Este usuário não tem permissão para visualizar esta página, 
        consulte o administrador do sistema</p>
      <a href="/" className="link">
        Voltar para Home
      </a>
    </div>
  );
}