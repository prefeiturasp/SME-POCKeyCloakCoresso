This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# SME-POCKeyCloakCoresso


POC Keycloak com Next.js
========================

Este é um projeto de Prova de Conceito (POC) que integra autenticação com Keycloak a uma aplicação Next.js. A solução demonstra um fluxo seguro de login e logout com controle de acesso baseado em roles, estilizado com um design limpo inspirado na paleta de cores azul e laranja do Microsoft Teams. Foi projetado para fins de desenvolvimento e apresentação, com um layout responsivo adequado para dispositivos desktop e móveis.

Funcionalidades
---------------

*   Autenticação usando Keycloak (realm: DEV, client: AUTOSSERVICO).
*   Controle de acesso baseado em roles (ex.: roles COPED e COGED).
*   Design responsivo com layout centralizado em uma caixa (card).
*   Funcionalidade de copiar para a área de transferência tokens de acesso e roles.
*   Constantes configuráveis para personalização fácil (ex.: cores, tamanhos, URLs).

Pré-requisitos
--------------

*   Node.js (versão 18.x ou superior recomendada).
*   npm (incluído com o Node.js).
*   Servidor Keycloak em execução (configurado com o realm DEV e client AUTOSSERVICO).

Instalação
----------

1.  **Clone o Repositório**
    
    bash
    
        git clone https://github.com/seu-usuario/keycloak-nextjs-poc.git
        cd keycloak-nextjs-poc
    
2.  **Instale as Dependências** Certifique-se de ter o Node.js e o npm instalados, então execute:
    
    bash
    
        npm install
    
3.  **Configure as Variáveis de Ambiente**
    *   Crie um arquivo .env.local na raiz do diretório.
    *   Adicione o seguinte, substituindo os placeholders pela sua configuração do Keycloak:
        
        text
        
            NEXTAUTH_URL=http://localhost:3000
            NEXTAUTH_SECRET=sua-chave-secreta
            KEYCLOAK_CLIENT_ID=AUTOSSERVICO
            KEYCLOAK_CLIENT_SECRET=sua-chave-secreta-do-cliente
            KEYCLOAK_ISSUER=http://seu-servidor-keycloak:8080/realms/DEV
        
    *   Nota: A NEXTAUTH_SECRET pode ser gerada usando openssl rand -hex 32.
4.  **Execute o Servidor de Desenvolvimento** Inicie a aplicação com:
    
    bash
    
        npm run dev
    
    Abra [http://localhost:3000](http://localhost:3000) no seu navegador para visualizar o resultado.
5.  **Configure o Keycloak**
    *   Certifique-se de que seu servidor Keycloak está rodando em http://seu-servidor-keycloak:8080.
    *   No realm DEV, configure o client AUTOSSERVICO com a URI de redirecionamento http://localhost:3000/api/auth/callback/keycloak.
    *   Crie usuários com roles (ex.: COPED, COGED) para testar as rotas protegidas.

Uso
---

*   Faça login usando o botão Keycloak na página inicial.
*   Após o login, visualize seus dados de usuário, token de acesso e roles.
*   Use os botões "Copiar Token" e "Copiar Roles" para copiar os valores para a área de transferência.
*   Acesse as páginas protegidas (/protected-coped e /protected-coged) com as roles correspondentes.
*   Faça logout para retornar à página inicial.

Estrutura do Projeto
--------------------

*   src/config/constants.ts: Contém as constantes configuráveis (cores, tamanhos, URLs).
*   src/pages/: Páginas da aplicação (index, protected-coped, protected-coged, etc.).
*   src/lib/: Componentes e lógica de autenticação.
*   src/styles/global.css: Estilos globais em CSS puro.
*   .env.local: Variáveis de ambiente para configuração.

Licença
-------

Este projeto está licenciado sob a MIT License. Veja o arquivo LICENSE para mais detalhes.

Contribuição
------------

Sinta-se à vontade para abrir issues ou pull requests no repositório GitHub. Sugestões e melhorias são bem-vindas!