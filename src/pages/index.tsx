import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';

export default function Home() {
  const { data: session, status } = useSession();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Token copiado para a área de transferência!');
    }).catch(err => {
      console.error('Erro ao copiar o token:', err);
    });
  };

  if (status === 'loading') {
    return (
      <div className="card">
        <p>Loading...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="card">
        <h1>POC Keycloak com Next.js</h1>
        <button onClick={() => signIn('keycloak')} className="btn">
          Login com Keycloak
        </button>
      </div>
    );
  }

  const handleLogout = async () => {
    const idToken = (session as any).idToken;
    const logoutUrl = new URL('http://10.50.1.208:8080/realms/DEV/protocol/openid-connect/logout');
    logoutUrl.searchParams.set('id_token_hint', idToken || '');
    logoutUrl.searchParams.set('post_logout_redirect_uri', 'http://localhost:3000');

    try {
      await signOut({ redirect: false });
      window.location.href = logoutUrl.toString();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const accessToken = (session as any).accessToken || '';
  const roles = JSON.stringify((session.user as any)?.roles || []);

  return (
    <div className="card">
      <h1>POC Keycloak com Next.js</h1>
      <p>Bem-vindo, {session.user?.name}</p>
      <p>Email: {session.user?.email}</p>
      <p className="token-text">Access Token: {accessToken}</p>
      <button
        onClick={() => copyToClipboard(accessToken)}
        className="copy-btn"
      >
        Copiar Token
      </button>
      <p className="token-text">Roles: {roles}</p>
      <button
        onClick={() => copyToClipboard(roles)}
        className="copy-btn"
      >
        Copiar Roles
      </button>
      <button onClick={handleLogout} className="btn">
        Logout
      </button>
      <div>
        <Link href="/protected-coped" className="link">
          Página Protegida COPED
        </Link>
        <br />
        <Link href="/protected-coged" className="link">
          Página Protegida COGED
        </Link>
      </div>
    </div>
  );
}